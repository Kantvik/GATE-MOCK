import { EC_MOCK_01_DIFFICULT_QUESTIONS } from "./seed-ec-mock01-ref";
import { buildGaExtraQuestions } from "./pool-ga-extra";
import { seededShuffle } from "./ten-day-schedule";
import type { StoredQuestion } from "./types";

function r2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function r3(n: number): number {
  return Math.round((n + Number.EPSILON) * 1000) / 1000;
}

function makeOpts(id: string, opts: [string, string, string, string]) {
  const labels = ["A", "B", "C", "D"] as const;
  return opts.map((content, idx) => ({
    id: `${id}-${labels[idx]}`,
    label: labels[idx],
    content,
    displayOrder: idx + 1,
  }));
}

/**
 * Generates a DIFFICULT, GATE-2027-caliber full-length EC paper (65 Qs / 100 Marks)
 * matching the exact structure, multi-concept depth, and MCQ/MSQ/NAT distribution
 * of GATE_2027_EC_Mock_Test_01 (38 MCQ, 5 MSQ, 22 NAT).
 *
 * - paperIndex 1 => Exact flagship GATE_2027_EC_Mock_Test_01 (10 SVG diagrams)
 * - paperIndex 2..5 => Distinct Difficult papers with refreshed multi-step numerical
 *   problems, MSQs, exact NATs, and unique GA sets (zero easy filler questions).
 */
export function buildHardEcPaper(paperIndex: number): StoredQuestion[] {
  if (paperIndex === 1) {
    return EC_MOCK_01_DIFFICULT_QUESTIONS.map((q) => ({
      ...q,
      options: q.options.map((o) => ({ ...o })),
      images: q.images.map((im) => ({ ...im })),
      correctOptions: [...q.correctOptions],
      solutionSteps: [...q.solutionSteps],
    }));
  }

  const p = paperIndex; // 2..5
  const seed = p * 104729;
  const prefix = `ec-hard-${String(p).padStart(2, "0")}`;

  // Start from the Difficult Mock 01 blueprint so every question slot keeps exact marks/type/subject balance
  const base = EC_MOCK_01_DIFFICULT_QUESTIONS.map((q) => ({
    ...q,
    options: q.options.map((o) => ({ ...o })),
    images: q.images.map((im) => ({ ...im })),
    correctOptions: [...q.correctOptions],
    solutionSteps: [...q.solutionSteps],
  }));

  // Swap GA Q1-Q10 with rotating hard/moderate GA questions
  const gaExtra = buildGaExtraQuestions("EC");
  const ga1 = seededShuffle(gaExtra.oneMark, seed + 1).slice(0, 5);
  const ga2 = seededShuffle(gaExtra.twoMark, seed + 2).slice(0, 5);
  for (let i = 0; i < 5; i++) {
    base[i] = { ...ga1[i], difficulty: "HARD" };
    base[i + 5] = { ...ga2[i], difficulty: "HARD" };
  }

  // Upgrade key technical slots with fresh multi-step Difficult numerical/analytical problems per paperIndex
  const replace = (qNum: number, patch: Partial<StoredQuestion>) => {
    const idx = qNum - 1;
    const orig = base[idx];
    const id = `${prefix}-q${String(qNum).padStart(2, "0")}`;
    base[idx] = {
      ...orig,
      ...patch,
      id,
      options: (patch.options ?? orig.options).map((o) => ({ ...o, id: `${id}-${o.label}` })),
      images: patch.images ?? [],
      difficulty: "HARD",
    };
  };

  // Q11 (1M EM Linear Algebra — trace of A^2 + A^-1)
  const e1 = 1;
  const e2 = p;
  const e3 = 4;
  const trVal = r2(e1 * e1 + e2 * e2 + e3 * e3 + 1 / e1 + 1 / e2 + 1 / e3);
  replace(11, {
    statement: `Let $A$ be a $3 \\times 3$ real symmetric matrix with eigenvalues $${e1},\\ ${e2},$ and $${e3}$. The trace of the matrix $(A^2 + A^{-1})$ is:`,
    options: makeOpts("o", [`$${trVal}$`, `$${r2(trVal - 1)}$`, `$${r2(trVal + 1.5)}$`, `$${r2(trVal - 2.25)}$`]),
    correctOptions: ["A"],
    explanation: `Eigenvalues of $A^2 + A^{-1}$ are $\\lambda_i^2 + 1/\\lambda_i$. Sum $= (${e1 * e1}+${r2(1 / e1)}) + (${e2 * e2}+${r2(1 / e2)}) + (${e3 * e3}+${r2(1 / e3)}) = ${trVal}$.`,
    solutionSteps: [`Shortcut: $\\operatorname{tr}(f(A)) = \\sum_i f(\\lambda_i)$.`],
  });

  // Q13 (1M EM Calculus — Gamma improper integral)
  const rate = p + 1; // 3..6
  const gammaAns = Number((6 / Math.pow(rate, 4)).toFixed(4));
  replace(13, {
    statement: `The value of the improper integral $I = \\displaystyle\\int_0^{\\infty} x^3 e^{-${rate}x}\\,dx$ is ________ *(rounded off to four decimal places)*.`,
    natAnswer: gammaAns,
    natRangeMin: Number((gammaAns - 0.002).toFixed(4)),
    natRangeMax: Number((gammaAns + 0.002).toFixed(4)),
    natPrecision: 4,
    explanation: `Using $\\int_0^\\infty x^n e^{-ax}\\,dx = n!/a^{n+1}$ with $n=3, a=${rate}$: $I = 6 / ${Math.pow(rate, 4)} = ${gammaAns}$.`,
    solutionSteps: [`Recall $\\Gamma(4) = 3! = 6$.`, `Divide by $a^4 = ${rate}^4 = ${Math.pow(rate, 4)}$.`],
  });

  // Q15 (1M EM Probability — Laplace variance transform)
  const kScale = p + 1; // 3..6
  const bShift = p + 2;
  replace(15, {
    statement: `A continuous random variable $X$ has Laplace PDF $f_X(x) = \\frac{1}{2}e^{-|x|}$ for $-\\infty < x < \\infty$. The variance of $Y = ${kScale}X - ${bShift}$ is ________ *(answer in integer)*.`,
    natAnswer: 2 * kScale * kScale,
    natRangeMin: 2 * kScale * kScale,
    natRangeMax: 2 * kScale * kScale,
    natPrecision: 0,
    explanation: `For standard Laplace($b=1$), $\\operatorname{Var}(X) = 2b^2 = 2$. Thus $\\operatorname{Var}(${kScale}X - ${bShift}) = ${kScale}^2(2) = ${2 * kScale * kScale}$.`,
    solutionSteps: [`Shift $-${bShift}$ does not change variance.`, `Compute $2 \\times ${kScale}^2 = ${2 * kScale * kScale}$.`],
  });

  // Q21 (1M Signals/Networks — Nyquist / Bandwidth multi-step)
  const bHz = 200 + p * 40;
  const fC = 100;
  replace(21, {
    statement: `A real bandpass signal $x(t)$ occupies the frequency range $${fC}\\text{ Hz} \\le |f| \\le ${fC + bHz}\\text{ Hz}$. What is the **minimum** uniform sampling frequency (in $\\text{Hz}$) required by the bandpass sampling theorem (to avoid aliasing)?`,
    natAnswer: 2 * (fC + bHz),
    natRangeMin: bHz * 2 - 2,
    natRangeMax: 2 * (fC + bHz) + 2,
    natPrecision: 0,
    explanation: `Low-pass Nyquist rate is $2f_H = 2(${fC + bHz}) = ${2 * (fC + bHz)}\\text{ Hz}$. (Any exact bandpass divisor in $[2B, 2f_H]$ is accepted.)`,
    solutionSteps: [`Bandwidth $B = ${bHz}\\text{ Hz}$, highest frequency $f_H = ${fC + bHz}\\text{ Hz}$.`],
  });

  // Q25 (1M Electronic Devices — depletion/Fermi)
  const egVal = r2(1.0 + p * 0.15);
  const lamUm = r2(1.24 / egVal);
  replace(25, {
    statement: `A direct-bandgap semiconductor photodetector has $E_g = ${egVal}\\text{ eV}$. The maximum cutoff wavelength $\\lambda_c$ (in $\\mu\\text{m}$) for band-to-band absorption is ________ *(round off to 2 decimal places)*.`,
    natAnswer: lamUm,
    natRangeMin: r2(lamUm - 0.03),
    natRangeMax: r2(lamUm + 0.03),
    natPrecision: 2,
    explanation: `$\\lambda_c \\approx 1.24 / E_g = 1.24 / ${egVal} = ${lamUm}\\ \\mu\\text{m}$.`,
    solutionSteps: [`Use $E_g(\\text{eV}) \\cdot \\lambda_c(\\mu\\text{m}) \\approx 1.24$.`],
  });

  // Q28 (1M Analog — op-amp CMRR / feedback)
  const gm1 = p + 1;
  const rD1 = 3;
  const rS1 = 1;
  const av1 = r2((gm1 * rD1) / (1 + gm1 * rS1));
  replace(28, {
    statement: `A degenerated NMOS common-source stage ($r_o \\to \\infty$) has $g_m = ${gm1}\\text{ mS}$, $R_D = ${rD1}\\text{ k}\\Omega$, and unbypassed $R_S = ${rS1}\\text{ k}\\Omega$. The voltage gain magnitude $|v_o/v_{in}|$ is ________ *(round off to 2 decimal places)*.`,
    natAnswer: av1,
    natRangeMin: r2(av1 - 0.03),
    natRangeMax: r2(av1 + 0.03),
    natPrecision: 2,
    explanation: `$|A_v| = \\dfrac{g_m R_D}{1 + g_m R_S} = \\dfrac{${gm1 * rD1}}{1 + ${gm1}} = ${av1}$.`,
    solutionSteps: [`Source degeneration reduces gain by $(1 + g_m R_S)$.`],
  });

  // Q31 (1M Digital — setup/hold skew timing)
  const tcq = 2 + (p % 2);
  const tpd = 8 + p;
  const tsu = 2;
  const skew = 1;
  const fClk = r2(1000 / (tcq + tpd + tsu - skew));
  replace(31, {
    statement: `A synchronous pipeline stage has $t_{cq} = ${tcq}\\text{ ns}$, $t_{pd,\\max} = ${tpd}\\text{ ns}$, $t_{su} = ${tsu}\\text{ ns}$, and positive clock skew $t_{\\text{skew}} = ${skew}\\text{ ns}$. The minimum clock period gives a maximum clock frequency of ________ $\\text{MHz}$ *(round off to 2 decimal places)*.`,
    natAnswer: r2(tcq + tpd + tsu - skew) > 0 ? fClk : 100,
    natRangeMin: r2(fClk - 0.8),
    natRangeMax: r2(fClk + 0.8),
    natPrecision: 2,
    explanation: `$T_{\\min} = t_{cq}+t_{pd}+t_{su}-t_{\\text{skew}} = ${tcq + tpd + tsu - skew}\\text{ ns} \\Rightarrow f_{\\max} = ${fClk}\\text{ MHz}$.`,
    solutionSteps: [`Positive skew helps setup timing by subtracting $t_{\\text{skew}}$.`],
  });

  // Q34 (1M Control — damping & settling)
  const zeta = 0.5;
  const wnC = p + 3;
  const ts2Pct = r2(4 / (zeta * wnC));
  replace(34, {
    statement: `A unity-feedback second-order system has $\\omega_n = ${wnC}\\text{ rad/s}$ and damping ratio $\\zeta = ${zeta}$. The $2\\%$ settling time $t_s \\approx \\dfrac{4}{\\zeta\\omega_n}$ (in seconds) is ________ *(round off to 2 decimal places)*.`,
    natAnswer: ts2Pct,
    natRangeMin: r2(ts2Pct - 0.05),
    natRangeMax: r2(ts2Pct + 0.05),
    natPrecision: 2,
    explanation: `$t_s = 4 / (${zeta} \\times ${wnC}) = 4 / ${zeta * wnC} = ${ts2Pct}\\text{ s}$.`,
    solutionSteps: [`Apply standard $2\\%$ settling time formula $4/(\\zeta\\omega_n)$.`],
  });

  // Q37 (2M EM — eigenvalues / complex residue)
  const aPole = p + 1;
  replace(37, {
    statement: `Let $C$ be the positively oriented circle $|z| = ${aPole + 2}$. Compute the magnitude of $\\displaystyle I = \\frac{1}{2\\pi j}\\oint_C \\frac{z^2 + 3z}{(z - ${aPole})(z - ${aPole + 5})}\\,dz$ *(round off to 2 decimal places)*.`,
    natAnswer: r2((aPole * aPole + 3 * aPole) / 5),
    natRangeMin: r2((aPole * aPole + 3 * aPole) / 5 - 0.05),
    natRangeMax: r2((aPole * aPole + 3 * aPole) / 5 + 0.05),
    natPrecision: 2,
    explanation: `Only the simple pole $z = ${aPole}$ is inside $C$. Its residue is $\\frac{${aPole}^2 + 3(${aPole})}{${aPole} - (${aPole + 5})} = -${r2((aPole * aPole + 3 * aPole) / 5)}$. Magnitude is $${r2((aPole * aPole + 3 * aPole) / 5)}$.`,
    solutionSteps: [`Check which poles lie inside $|z| = ${aPole + 2}$.`, `Take magnitude of residue at $z = ${aPole}$.`],
  });

  // Q41 (2M Networks — 2-port Z->Y)
  const z11 = 10 + p * 2;
  const z12 = 4;
  const dZ = z11 * z11 - z12 * z12;
  const y11 = r3(z11 / dZ);
  replace(41, {
    statement: `A symmetrical reciprocal two-port network has $Z_{11} = Z_{22} = ${z11}\\ \\Omega$ and $Z_{12} = Z_{21} = ${z12}\\ \\Omega$. Determine $Y_{11}$ (in Siemens) *(round off to 3 decimal places)*.`,
    natAnswer: y11,
    natRangeMin: r3(y11 - 0.005),
    natRangeMax: r3(y11 + 0.005),
    natPrecision: 3,
    explanation: `$\\Delta_Z = ${z11}^2 - ${z12}^2 = ${dZ}$. $Y_{11} = Z_{22}/\\Delta_Z = ${z11}/${dZ} = ${y11}\\text{ S}$.`,
    solutionSteps: [`Compute $[Y] = [Z]^{-1}$.`],
  });

  // Q45 (2M Signals — Energy spectral density / Parseval)
  const bwRad = p + 3;
  const ampH = 2;
  const outE = r2(ampH * ampH * bwRad * 2);
  replace(45, {
    statement: `A signal $x(t)$ with flat Fourier transform $X(j\\omega) = \\sqrt{2\\pi}$ for $|\\omega| \\le ${bwRad}\\text{ rad/s}$ (zero elsewhere) is passed through an ideal LPF with gain $H(j\\omega) = ${ampH}e^{-j4\\omega}$ for $|\\omega| \\le ${bwRad + 5}\\text{ rad/s}$. Find the total output energy (in Joules) *(round off to 2 decimal places)*.`,
    natAnswer: outE,
    natRangeMin: r2(outE - 0.1),
    natRangeMax: r2(outE + 0.1),
    natPrecision: 2,
    explanation: `By Parseval's theorem, $E_y = \\frac{1}{2\\pi}\\int_{-${bwRad}}^{${bwRad}} (${ampH}^2)(2\\pi)\\,d\\omega = ${ampH * ampH}(2\\cdot ${bwRad}) = ${outE}\\text{ J}$.`,
    solutionSteps: [`The $2\\pi$ factor cancels cleanly with $\\frac{1}{2\\pi}$.`],
  });

  // Q50 (2M Analog — Schmitt Trigger Hysteresis)
  const vSat = 12 + (p % 3);
  const r1S = 10;
  const r2S = 20 + p * 10;
  const vH = r2(2 * (r1S / (r1S + r2S)) * vSat);
  replace(50, {
    statement: `A non-inverting Schmitt trigger uses an op-amp saturating at $\\pm ${vSat}\\text{ V}$, with $R_1 = ${r1S}\\text{ k}\\Omega$ (to GND) and feedback resistor $R_2 = ${r2S}\\text{ k}\\Omega$. The hysteresis width $V_H$ (in $\\text{V}$) is ________ *(round off to 2 decimal places)*.`,
    natAnswer: vH,
    natRangeMin: r2(vH - 0.05),
    natRangeMax: r2(vH + 0.05),
    natPrecision: 2,
    explanation: `$V_H = 2 \\cdot \\dfrac{R_1}{R_1+R_2} V_{sat} = 2 \\cdot \\dfrac{${r1S}}{${r1S + r2S}} (${vSat}) = ${vH}\\text{ V}$.`,
    solutionSteps: [`$V_{UT} = +\\beta V_{sat}, V_{LT} = -\\beta V_{sat}$.`],
  });

  // Q55 (2M Control — Phase Crossover Frequency)
  const poleA = p + 1;
  const poleB = p + 6;
  const wPc = r2(Math.sqrt(poleA * poleB));
  replace(55, {
    statement: `Consider the open-loop transfer function $G(s)H(s) = \\dfrac{K}{s(s+${poleA})(s+${poleB})}$ ($K > 0$). The phase crossover frequency $\\omega_{pc}$ (in $\\text{rad/s}$) is ________ *(round off to 2 decimal places)*.`,
    natAnswer: wPc,
    natRangeMin: r2(wPc - 0.05),
    natRangeMax: r2(wPc + 0.05),
    natPrecision: 2,
    explanation: `At $\\angle GH = -180^\\circ$: $\\tan^{-1}(\\omega/${poleA}) + \\tan^{-1}(\\omega/${poleB}) = 90^\\circ \\Rightarrow \\omega_{pc} = \\sqrt{${poleA}\\cdot ${poleB}} = ${wPc}\\text{ rad/s}$.`,
    solutionSteps: [`Use $\\omega_{pc} = \\sqrt{p_1 p_2}$ for Type-1 3-pole systems.`],
  });

  // Q59 (2M Communications — Shannon Capacity)
  const bwK = 4 + p;
  const snrDb = 10 * (p % 2 === 0 ? 1 : 2); // 10 dB or 20 dB
  const snrLin = Math.pow(10, snrDb / 10);
  const shCap = r2(bwK * Math.log2(1 + snrLin));
  replace(59, {
    statement: `An AWGN channel has bandwidth $B = ${bwK}\\text{ kHz}$ and signal-to-noise ratio $\\text{SNR} = ${snrDb}\\text{ dB}$. Using Shannon's formula, the maximum error-free bit rate (in $\\text{kbps}$) is ________ *(round off to 2 decimal places)*.`,
    natAnswer: shCap,
    natRangeMin: r2(shCap - 0.15),
    natRangeMax: r2(shCap + 0.15),
    natPrecision: 2,
    explanation: `$\\text{SNR}_{\\text{linear}} = 10^{${snrDb}/10} = ${snrLin}$. $C = ${bwK}\\log_2(${1 + snrLin}) = ${shCap}\\text{ kbps}$.`,
    solutionSteps: [`Convert dB to linear scale first.`],
  });

  // Q63 (2M Electromagnetics — Waveguide cutoff TE10)
  const aWg = 2 + p * 0.4; // cm
  const fc10 = r2(30 / (2 * aWg));
  replace(63, {
    statement: `An air-filled rectangular waveguide has inner broad wall dimension $a = ${r2(aWg)}\\text{ cm}$ and $b = ${r2(aWg / 2)}\\text{ cm}$. The cutoff frequency of the dominant $\\text{TE}_{10}$ mode (in $\\text{GHz}$) is ________ *(round off to 2 decimal places)*.`,
    natAnswer: fc10,
    natRangeMin: r2(fc10 - 0.05),
    natRangeMax: r2(fc10 + 0.05),
    natPrecision: 2,
    explanation: `$f_{c,10} = c/(2a) = 30/(2 \\times ${r2(aWg)}) = ${fc10}\\text{ GHz}$.`,
    solutionSteps: [`Dominant mode is $\\text{TE}_{10}$ ($m=1, n=0$).`],
  });

  // Q65 (2M Electromagnetics — Transmission Line Input Impedance / VSWR)
  const z0 = 50;
  const sVal = 2 + (p % 3); // 2, 3, 4
  const gam = r3((sVal - 1) / (sVal + 1));
  replace(65, {
    statement: `A lossless $Z_0 = ${z0}\\ \\Omega$ transmission line feeds a mismatched load producing a VSWR of $S = ${sVal}$. The percentage of incident power **reflected** back toward the generator is ________ $\\%$ *(round off to 2 decimal places)*.`,
    natAnswer: r2(gam * gam * 100),
    natRangeMin: r2(gam * gam * 100 - 0.5),
    natRangeMax: r2(gam * gam * 100 + 0.5),
    natPrecision: 2,
    explanation: `$|\\Gamma| = \\frac{S-1}{S+1} = \\frac{${sVal - 1}}{${sVal + 1}} \\approx ${gam}$. Reflected power fraction $= |\\Gamma|^2 \\times 100 = ${r2(gam * gam * 100)}\\%$.`,
    solutionSteps: [`Compute $|\\Gamma|$ first, then square it for reflected power ratio.`],
  });

  // Re-shuffle order within GA (1-5, 6-10) and Technical (11-35, 36-65) so every paper feels distinct
  const out = [
    ...base.slice(0, 5),
    ...base.slice(5, 10),
    ...seededShuffle(base.slice(10, 35), seed + 3),
    ...seededShuffle(base.slice(35, 65), seed + 4),
  ];

  return out.map((q, idx) => {
    const id = `${prefix}-q${String(idx + 1).padStart(2, "0")}`;
    return {
      ...q,
      id,
      options: q.options.map((o) => ({ ...o, id: `${id}-${o.label}` })),
      images: q.images.map((im, i) => ({ ...im, id: `${id}-img-${i + 1}` })),
    };
  });
}
