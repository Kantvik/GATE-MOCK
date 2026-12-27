/* GATE 2027 ECE — Authentic CBT Mock Test Engine + Report & Download Manager */
(() => {
  "use strict";

  const TESTS = (window.GATE_MOCK_TESTS || []).slice();
  const DURATION_SEC = 180 * 60; // 3 hours

  let state = {
    paper: null,
    candName: "GATE Aspirant",
    candRoll: "EC27S100001",
    currentIdx: 0,
    section: "GA",
    remainingSec: DURATION_SEC,
    startTimeIso: null,
    endTimeIso: null,
    // responses[idx]: null | string ("A" for MCQ, "5.50" for NAT) | string[] (["A","C"] for MSQ)
    responses: [],
    // statuses[idx]: 'not-visited' | 'not-answered' | 'answered' | 'marked' | 'answered-marked'
    statuses: [],
    timeSpent: [],
    timerHandle: null,
    lastTickTs: null,
    submitted: false,
    reportFilter: "all",
  };

  const $ = (id) => document.getElementById(id);

  function renderMath(el) {
    if (window.renderMathInElement && el) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
        ],
        throwOnError: false,
      });
    }
  }

  function storageKey(testNo) {
    return `gate2027_ec_cbt_test_${testNo}`;
  }

  function saveProgress() {
    if (!state.paper || state.submitted) return;
    const payload = {
      testNo: state.paper.test_no,
      candName: state.candName,
      candRoll: state.candRoll,
      currentIdx: state.currentIdx,
      remainingSec: state.remainingSec,
      startTimeIso: state.startTimeIso,
      responses: state.responses,
      statuses: state.statuses,
      timeSpent: state.timeSpent,
    };
    try {
      localStorage.setItem(storageKey(state.paper.test_no), JSON.stringify(payload));
      const st = $("autosave-status");
      if (st) st.textContent = "Auto-saved " + new Date().toLocaleTimeString();
    } catch (_) {}
  }

  function clearProgress(testNo) {
    try { localStorage.removeItem(storageKey(testNo)); } catch (_) {}
  }

  function loadProgress(testNo) {
    try {
      const raw = localStorage.getItem(storageKey(testNo));
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function showScreen(id) {
    ["screen-login", "screen-instr", "screen-exam", "screen-report"].forEach((s) => {
      $(s).classList.toggle("hidden", s !== id);
    });
  }

  // ==================== SCREEN 1: LANDING ====================
  function initLanding() {
    const sel = $("paper-select");
    sel.innerHTML = "";
    TESTS.forEach((p, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      const tag = p.test_no === 2 ? " [NEW UNSOLVED]" : " [Bonus Practice]";
      opt.textContent = `Mock Test ${String(p.test_no).padStart(2, "0")} — ${p.difficulty}${tag}`;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", updatePaperPreview);
    updatePaperPreview();

    $("btn-proceed-instr").addEventListener("click", () => {
      state.candName = ($("cand-name").value || "GATE Aspirant").trim();
      state.candRoll = ($("cand-roll").value || "EC27S100001").trim();
      state.paper = TESTS[Number(sel.value)];
      showScreen("screen-instr");
    });

    $("btn-resume").addEventListener("click", () => {
      const p = TESTS[Number(sel.value)];
      const saved = loadProgress(p.test_no);
      if (saved) startExam(p, saved);
    });

    $("btn-discard").addEventListener("click", () => {
      const p = TESTS[Number(sel.value)];
      clearProgress(p.test_no);
      $("resume-banner").classList.add("hidden");
    });
  }

  function updatePaperPreview() {
    const p = TESTS[Number($("paper-select").value)];
    if (!p) return;
    $("preview-title").textContent = `GATE 2027 EC — Mock Test ${String(p.test_no).padStart(2, "0")}`;
    const c = { MCQ: 0, MSQ: 0, NAT: 0 };
    p.questions.forEach((q) => (c[q.type] = (c[q.type] || 0) + 1));
    $("preview-pills").innerHTML = `
      <span class="pill red">${p.difficulty}</span>
      <span class="pill">MCQ: ${c.MCQ}</span>
      <span class="pill purple">MSQ: ${c.MSQ}</span>
      <span class="pill green">NAT: ${c.NAT}</span>
    `;
    $("preview-focus").textContent = p.focus || "";
    const saved = loadProgress(p.test_no);
    $("resume-banner").classList.toggle("hidden", !saved);
  }

  // ==================== SCREEN 2: INSTRUCTIONS ====================
  function initInstructions() {
    $("chk-agree").addEventListener("change", (e) => {
      $("btn-start-exam").disabled = !e.target.checked;
    });
    $("btn-back-login").addEventListener("click", () => showScreen("screen-login"));
    $("btn-start-exam").addEventListener("click", () => {
      startExam(state.paper, null);
    });
  }

  // ==================== SCREEN 3: EXAM ====================
  function startExam(paper, saved) {
    state.paper = paper;
    state.submitted = false;
    if (saved) {
      state.candName = saved.candName || state.candName;
      state.candRoll = saved.candRoll || state.candRoll;
      state.currentIdx = saved.currentIdx || 0;
      state.remainingSec = Math.max(10, saved.remainingSec || DURATION_SEC);
      state.startTimeIso = saved.startTimeIso || new Date().toISOString();
      state.responses = saved.responses || paper.questions.map(() => null);
      state.statuses = saved.statuses || paper.questions.map(() => "not-visited");
      state.timeSpent = saved.timeSpent || paper.questions.map(() => 0);
    } else {
      state.currentIdx = 0;
      state.remainingSec = DURATION_SEC;
      state.startTimeIso = new Date().toISOString();
      state.responses = paper.questions.map(() => null);
      state.statuses = paper.questions.map(() => "not-visited");
      state.timeSpent = paper.questions.map(() => 0);
    }

    $("exam-header-title").textContent = `GATE 2027 EC — Mock Test ${String(paper.test_no).padStart(2, "0")} (${paper.difficulty})`;
    $("cand-name-label").textContent = state.candName;
    $("cand-roll-label").textContent = state.candRoll;
    $("cand-avatar").textContent = (state.candName[0] || "G").toUpperCase();

    showScreen("screen-exam");
    goToQuestion(state.currentIdx);
    startTimer();
  }

  function startTimer() {
    if (state.timerHandle) clearInterval(state.timerHandle);
    state.lastTickTs = Date.now();
    renderTimer();
    state.timerHandle = setInterval(() => {
      const now = Date.now();
      const dt = Math.max(1, Math.round((now - state.lastTickTs) / 1000));
      state.lastTickTs = now;
      state.remainingSec = Math.max(0, state.remainingSec - dt);
      state.timeSpent[state.currentIdx] = (state.timeSpent[state.currentIdx] || 0) + dt;
      renderTimer();
      if (state.remainingSec % 10 === 0) saveProgress();
      if (state.remainingSec <= 0) {
        clearInterval(state.timerHandle);
        submitExam(true);
      }
    }, 1000);
  }

  function formatTime(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
  }

  function renderTimer() {
    const el = $("timer-display");
    el.textContent = formatTime(state.remainingSec);
    el.classList.toggle("warn", state.remainingSec <= 1800 && state.remainingSec > 300);
    el.classList.toggle("danger", state.remainingSec <= 300);
  }

  function hasResponse(resp) {
    if (resp === null || resp === undefined) return false;
    if (Array.isArray(resp)) return resp.length > 0;
    return String(resp).trim() !== "";
  }

  function captureCurrentInput() {
    const q = state.paper.questions[state.currentIdx];
    if (q.type === "MCQ") {
      const checked = document.querySelector('input[name="mcq-opt"]:checked');
      state.responses[state.currentIdx] = checked ? checked.value : null;
    } else if (q.type === "MSQ") {
      const checked = Array.from(document.querySelectorAll('input[name="msq-opt"]:checked')).map((el) => el.value).sort();
      state.responses[state.currentIdx] = checked.length ? checked : null;
    } else {
      const inp = $("nat-input");
      if (inp) {
        const v = inp.value.trim();
        state.responses[state.currentIdx] = v === "" ? null : v;
      }
    }
  }

  function goToQuestion(idx) {
    state.currentIdx = idx;
    const q = state.paper.questions[idx];
    if (state.statuses[idx] === "not-visited") {
      state.statuses[idx] = "not-answered";
    }
    state.section = idx < 10 ? "GA" : "EC";
    document.querySelectorAll(".sec-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.sec === state.section);
    });

    $("q-number-label").textContent = `Question No. ${q.num}`;
    const overlapBadge = q.overlap ? ` | Overlap: ${q.overlap}` : "";
    $("q-subject-tag").textContent = `${q.subject}${q.topic ? " — " + q.topic : ""}${overlapBadge}`;

    const negText = q.type === "MCQ" ? (q.marks === 1 ? "−1/3" : "−2/3") : "0";
    $("q-marks-label").innerHTML = `
      <span class="pill ${q.type === "MSQ" ? "purple" : q.type === "NAT" ? "green" : ""}">${q.type}</span>
      &nbsp; +${q.marks} Mark${q.marks > 1 ? "s" : ""} &nbsp;|&nbsp; Negative: <strong>${negText}</strong>
    `;

    $("q-stem").innerHTML = q.stem;
    const figBox = $("q-figure");
    if (q.figure) {
      figBox.innerHTML = q.figure;
      figBox.classList.remove("hidden");
    } else {
      figBox.innerHTML = "";
      figBox.classList.add("hidden");
    }

    const inputArea = $("q-input-area");
    const savedResp = state.responses[idx];
    const letters = ["A", "B", "C", "D"];

    if (q.type === "MCQ" || q.type === "MSQ") {
      const isMulti = q.type === "MSQ";
      const list = document.createElement("div");
      list.className = "options-list";
      q.options.forEach((optText, i) => {
        const letter = letters[i];
        const isSel = isMulti ? Array.isArray(savedResp) && savedResp.includes(letter) : savedResp === letter;
        const lbl = document.createElement("label");
        lbl.className = "opt-card" + (isSel ? " selected" : "");
        lbl.innerHTML = `
          <input type="${isMulti ? "checkbox" : "radio"}" name="${isMulti ? "msq-opt" : "mcq-opt"}" value="${letter}" ${isSel ? "checked" : ""} />
          <span class="opt-letter">(${letter})</span>
          <span class="opt-html">${optText}</span>
        `;
        lbl.querySelector("input").addEventListener("change", () => {
          list.querySelectorAll(".opt-card").forEach((c) => {
            c.classList.toggle("selected", c.querySelector("input").checked);
          });
        });
        list.appendChild(lbl);
      });
      inputArea.innerHTML = isMulti
        ? `<div style="font-size:12px;color:#5b21b6;font-weight:600;margin-bottom:4px;">Select ALL correct options (MSQ):</div>`
        : "";
      inputArea.appendChild(list);
    } else {
      const val = savedResp !== null && savedResp !== undefined ? String(savedResp) : "";
      inputArea.innerHTML = `
        <div class="nat-box">
          <div style="font-size:12px;color:#166534;font-weight:600;margin-bottom:6px;">Enter Numerical Answer (NAT):</div>
          <input id="nat-input" class="nat-input" type="text" value="${val.replace(/"/g, "&quot;")}" placeholder="e.g. -6.0 or 559" />
          <div class="nat-grid" id="nat-keypad"></div>
        </div>
      `;
      const keys = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", ".", "-", "←", "Clear All"];
      const kp = $("nat-keypad");
      keys.forEach((k) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nat-key" + (k === "Clear All" ? " wide" : "");
        btn.textContent = k;
        btn.addEventListener("click", () => {
          const inp = $("nat-input");
          if (k === "←") inp.value = inp.value.slice(0, -1);
          else if (k === "Clear All") inp.value = "";
          else if (k === "." && inp.value.includes(".")) return;
          else if (k === "-" && inp.value.length > 0) return;
          else inp.value += k;
        });
        kp.appendChild(btn);
      });
    }

    renderMath($("q-scroll-area"));
    $("q-scroll-area").scrollTop = 0;
    renderPalette();
    saveProgress();
  }

  function renderPalette() {
    const isGA = state.section === "GA";
    $("palette-sec-title").textContent = isGA ? "General Aptitude (Q.1–Q.10)" : "Engg. Maths & Core EC (Q.11–Q.65)";
    const start = isGA ? 0 : 10;
    const end = isGA ? 10 : state.paper.questions.length;

    const grid = $("palette-grid");
    grid.innerHTML = "";
    for (let i = start; i < end; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `q-badge ${state.statuses[i]}` + (i === state.currentIdx ? " current" : "");
      btn.textContent = String(i + 1);
      btn.title = `Q.${i + 1} (${state.paper.questions[i].type}, ${state.paper.questions[i].marks}M)`;
      btn.addEventListener("click", () => {
        captureCurrentInput();
        goToQuestion(i);
      });
      grid.appendChild(btn);
    }

    const cnt = { "answered": 0, "not-answered": 0, "not-visited": 0, "marked": 0, "answered-marked": 0 };
    state.statuses.forEach((s) => cnt[s]++);
    $("cnt-ans").textContent = cnt["answered"];
    $("cnt-notans").textContent = cnt["not-answered"];
    $("cnt-notvis").textContent = cnt["not-visited"];
    $("cnt-mark").textContent = cnt["marked"];
    $("cnt-ansmark").textContent = cnt["answered-marked"];
  }

  function initExamButtons() {
    document.querySelectorAll(".sec-tab").forEach((b) => {
      b.addEventListener("click", () => {
        captureCurrentInput();
        const target = b.dataset.sec === "GA" ? 0 : 10;
        goToQuestion(target);
      });
    });

    $("btn-save-next").addEventListener("click", () => {
      captureCurrentInput();
      state.statuses[state.currentIdx] = hasResponse(state.responses[state.currentIdx]) ? "answered" : "not-answered";
      const next = (state.currentIdx + 1) % state.paper.questions.length;
      goToQuestion(next);
    });

    $("btn-mark-next").addEventListener("click", () => {
      captureCurrentInput();
      state.statuses[state.currentIdx] = hasResponse(state.responses[state.currentIdx]) ? "answered-marked" : "marked";
      const next = (state.currentIdx + 1) % state.paper.questions.length;
      goToQuestion(next);
    });

    $("btn-clear").addEventListener("click", () => {
      state.responses[state.currentIdx] = null;
      state.statuses[state.currentIdx] = "not-answered";
      goToQuestion(state.currentIdx);
    });

    $("btn-prev").addEventListener("click", () => {
      captureCurrentInput();
      const prev = (state.currentIdx - 1 + state.paper.questions.length) % state.paper.questions.length;
      goToQuestion(prev);
    });

    $("btn-submit-exam").addEventListener("click", openSubmitModal);
    $("btn-open-qp").addEventListener("click", openQuestionPaperModal);
    $("btn-open-instr").addEventListener("click", openInstructionsModal);
    $("btn-open-calc").addEventListener("click", () => $("calc-popup").classList.toggle("hidden"));
    $("btn-close-calc").addEventListener("click", () => $("calc-popup").classList.add("hidden"));
    $("btn-modal-close").addEventListener("click", closeModal);
  }

  // ==================== MODALS ====================
  function openModal(title, bodyHtml, footHtml) {
    $("modal-title").textContent = title;
    $("modal-body").innerHTML = bodyHtml;
    $("modal-foot").innerHTML = footHtml || "";
    $("modal-backdrop").classList.remove("hidden");
    renderMath($("modal-body"));
  }
  function closeModal() { $("modal-backdrop").classList.add("hidden"); }

  function openSubmitModal() {
    captureCurrentInput();
    saveProgress();
    const cnt = { "answered": 0, "not-answered": 0, "not-visited": 0, "marked": 0, "answered-marked": 0 };
    state.statuses.forEach((s) => cnt[s]++);
    const body = `
      <p>Are you sure you want to submit <strong>Mock Test ${String(state.paper.test_no).padStart(2, "0")}</strong>? You will not be able to change your answers after submission.</p>
      <table class="rep-tbl">
        <tr><th>Answered</th><th>Not Answered</th><th>Not Visited</th><th>Marked Only</th><th>Answered &amp; Marked</th></tr>
        <tr>
          <td style="color:#15803d;font-weight:700;">${cnt["answered"]}</td>
          <td style="color:#b91c1c;font-weight:700;">${cnt["not-answered"]}</td>
          <td>${cnt["not-visited"]}</td>
          <td style="color:#5b21b6;font-weight:700;">${cnt["marked"]}</td>
          <td style="color:#5b21b6;font-weight:700;">${cnt["answered-marked"]}</td>
        </tr>
      </table>
      <p style="margin-top:10px;font-size:12.5px;color:#475569;">Remaining Time: <strong>${formatTime(state.remainingSec)}</strong></p>
    `;
    const foot = `
      <button type="button" class="btn btn-outline" id="mod-cancel">Continue Exam</button>
      <button type="button" class="btn btn-danger" id="mod-confirm-sub">Submit &amp; Generate Report</button>
    `;
    openModal("Confirm Exam Submission", body, foot);
    $("mod-cancel").addEventListener("click", closeModal);
    $("mod-confirm-sub").addEventListener("click", () => {
      closeModal();
      submitExam(false);
    });
  }

  function openQuestionPaperModal() {
    captureCurrentInput();
    let html = `<div style="font-size:12.5px;margin-bottom:10px;color:#475569;">Click any question number below to jump directly to it.</div>`;
    state.paper.questions.forEach((q, i) => {
      html += `<div style="border-bottom:1px solid #e2e8f0;padding:8px 0;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <button type="button" class="btn btn-outline qp-jump" data-idx="${i}" style="padding:2px 8px;font-size:12px;">Q.${q.num}</button>
          <span style="font-size:11.5px;color:#475569;">${q.subject} | ${q.type} | ${q.marks}M</span>
        </div>
        <div style="margin-top:4px;font-size:13px;">${q.stem}</div>
      </div>`;
    });
    openModal(`Full Question Paper — Mock Test ${String(state.paper.test_no).padStart(2, "0")}`, html,
      `<button type="button" class="btn btn-primary" id="qp-close-btn">Close</button>`);
    $("qp-close-btn").addEventListener("click", closeModal);
    document.querySelectorAll(".qp-jump").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        closeModal();
        goToQuestion(idx);
      });
    });
  }

  function openInstructionsModal() {
    openModal("Exam Instructions & Marking Scheme", `
      <ul style="line-height:1.65;font-size:13.5px;">
        <li><strong>MCQ:</strong> +1 / &minus;1/3 (1M question), +2 / &minus;2/3 (2M question).</li>
        <li><strong>MSQ:</strong> Full marks only if ALL correct and NO wrong options are selected. No negative marking.</li>
        <li><strong>NAT:</strong> Enter numerical value (small rounding tolerance &plusmn;0.05 for decimals, exact for integers). No negative marking.</li>
        <li><strong>Answered &amp; Marked for Review</strong> questions ARE evaluated during final scoring.</li>
      </ul>
    `, `<button type="button" class="btn btn-primary" id="ins-close-btn">Close</button>`);
    $("ins-close-btn").addEventListener("click", closeModal);
  }

  // ==================== SCIENTIFIC CALCULATOR ====================
  function initCalculator() {
    const disp = $("calc-display");
    let expr = "";
    const btns = [
      ["C", "clr"], ["(", ""], [")", ""], ["←", "clr"], ["÷", "op"],
      ["sin(", ""], ["cos(", ""], ["tan(", ""], ["π", ""], ["×", "op"],
      ["ln(", ""], ["log(", ""], ["√(", ""], ["^", ""], ["−", "op"],
      ["7", ""], ["8", ""], ["9", ""], ["e", ""], ["+", "op"],
      ["4", ""], ["5", ""], ["6", ""], ["1/x", ""], ["=", "eq"],
      ["1", ""], ["2", ""], ["3", ""], ["0", ""], [".", ""],
    ];
    const grid = $("calc-keys");
    btns.forEach(([label, cls]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "calc-btn " + cls;
      b.textContent = label;
      b.addEventListener("click", () => {
        if (label === "C") { expr = ""; disp.textContent = "0"; return; }
        if (label === "←") { expr = expr.slice(0, -1); disp.textContent = expr || "0"; return; }
        if (label === "1/x") { expr = `1/(${expr || "1"})`; disp.textContent = expr; return; }
        if (label === "=") {
          try {
            const jsExpr = expr
              .replace(/÷/g, "/").replace(/×/g, "*").replace(/−/g, "-")
              .replace(/π/g, "Math.PI").replace(/\be\b/g, "Math.E")
              .replace(/sin\(/g, "Math.sin(").replace(/cos\(/g, "Math.cos(").replace(/tan\(/g, "Math.tan(")
              .replace(/ln\(/g, "Math.log(").replace(/log\(/g, "Math.log10(")
              .replace(/√\(/g, "Math.sqrt(").replace(/\^/g, "**");
            const val = Function(`"use strict"; return (${jsExpr});`)();
            expr = Number.isFinite(val) ? String(Number(val.toPrecision(10))) : "Error";
            disp.textContent = expr;
          } catch (_) { disp.textContent = "Error"; expr = ""; }
          return;
        }
        expr += label;
        disp.textContent = expr;
      });
      grid.appendChild(b);
    });

    // Draggable header
    const popup = $("calc-popup");
    const drag = $("calc-drag");
    let ox = 0, oy = 0, dragging = false;
    drag.addEventListener("mousedown", (e) => {
      dragging = true;
      ox = e.clientX - popup.offsetLeft;
      oy = e.clientY - popup.offsetTop;
    });
    document.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      popup.style.left = Math.max(0, e.clientX - ox) + "px";
      popup.style.top = Math.max(0, e.clientY - oy) + "px";
      popup.style.right = "auto";
    });
    document.addEventListener("mouseup", () => { dragging = false; });
  }

  // ==================== SCORING ENGINE ====================
  function evaluateQuestion(q, resp) {
    const attempted = hasResponse(resp) && (state.statuses[q.num - 1] === "answered" || state.statuses[q.num - 1] === "answered-marked" || hasResponse(resp));
    if (!attempted || !hasResponse(resp)) {
      return { status: "unattempted", awarded: 0, userAns: "—", isCorrect: false };
    }

    if (q.type === "MCQ") {
      const user = String(resp).trim().toUpperCase();
      const key = String(q.answer).trim().toUpperCase();
      if (user === key) return { status: "correct", awarded: q.marks, userAns: user, isCorrect: true };
      const neg = q.marks === 1 ? -1 / 3 : -2 / 3;
      return { status: "wrong", awarded: neg, userAns: user, isCorrect: false };
    }

    if (q.type === "MSQ") {
      const uArr = (Array.isArray(resp) ? resp : String(resp).split(",")).map((s) => s.trim().toUpperCase()).filter(Boolean).sort();
      const kArr = String(q.answer).split(",").map((s) => s.trim().toUpperCase()).filter(Boolean).sort();
      const same = uArr.length === kArr.length && uArr.every((v, i) => v === kArr[i]);
      return { status: same ? "correct" : "wrong", awarded: same ? q.marks : 0, userAns: uArr.join(", "), isCorrect: same };
    }

    // NAT
    const uNum = parseFloat(String(resp).trim());
    const kNum = parseFloat(String(q.answer).trim());
    let ok = false;
    if (!Number.isNaN(uNum) && !Number.isNaN(kNum)) {
      const absKey = Math.abs(kNum);
      const tol = Number.isInteger(kNum) && !String(q.answer).includes(".") ? 0.01 : Math.max(0.05, 0.01 * absKey);
      ok = Math.abs(uNum - kNum) <= tol;
    }
    return { status: ok ? "correct" : "wrong", awarded: ok ? q.marks : 0, userAns: String(resp).trim(), isCorrect: ok };
  }

  function buildEvaluation() {
    const rows = state.paper.questions.map((q, i) => {
      const ev = evaluateQuestion(q, state.responses[i]);
      return { q, ev, timeSec: state.timeSpent[i] || 0 };
    });

    let totalScore = 0, positiveMarks = 0, negativeMarks = 0;
    let correct = 0, wrong = 0, unattempted = 0;
    const bySubj = {};
    const byType = {
      MCQ: { total: 0, att: 0, cor: 0, wrg: 0, score: 0, max: 0 },
      MSQ: { total: 0, att: 0, cor: 0, wrg: 0, score: 0, max: 0 },
      NAT: { total: 0, att: 0, cor: 0, wrg: 0, score: 0, max: 0 },
    };

    rows.forEach(({ q, ev }) => {
      totalScore += ev.awarded;
      if (ev.awarded > 0) positiveMarks += ev.awarded;
      if (ev.awarded < 0) negativeMarks += Math.abs(ev.awarded);
      if (ev.status === "correct") correct++;
      else if (ev.status === "wrong") wrong++;
      else unattempted++;

      if (!bySubj[q.subject]) bySubj[q.subject] = { total: 0, att: 0, cor: 0, wrg: 0, score: 0, max: 0 };
      bySubj[q.subject].total++;
      bySubj[q.subject].max += q.marks;
      bySubj[q.subject].score += ev.awarded;
      if (ev.status !== "unattempted") bySubj[q.subject].att++;
      if (ev.status === "correct") bySubj[q.subject].cor++;
      if (ev.status === "wrong") bySubj[q.subject].wrg++;

      byType[q.type].total++;
      byType[q.type].max += q.marks;
      byType[q.type].score += ev.awarded;
      if (ev.status !== "unattempted") byType[q.type].att++;
      if (ev.status === "correct") byType[q.type].cor++;
      if (ev.status === "wrong") byType[q.type].wrg++;
    });

    const attempted = correct + wrong;
    const accuracy = attempted ? (correct / attempted) * 100 : 0;
    const totalTimeSec = DURATION_SEC - state.remainingSec;
    return { rows, totalScore, positiveMarks, negativeMarks, correct, wrong, unattempted, attempted, accuracy, bySubj, byType, totalTimeSec };
  }

  let latestEval = null;

  function submitExam(autoSubmitted) {
    if (state.timerHandle) clearInterval(state.timerHandle);
    captureCurrentInput();
    state.submitted = true;
    state.endTimeIso = new Date().toISOString();
    clearProgress(state.paper.test_no);
    latestEval = buildEvaluation();
    renderReport(latestEval, autoSubmitted);
    showScreen("screen-report");
    window.scrollTo(0, 0);
  }

  function renderReport(evData, autoSubmitted) {
    $("rep-title").textContent = `GATE 2027 ECE — Mock Test ${String(state.paper.test_no).padStart(2, "0")} Complete Report`;
    $("rep-cand-info").innerHTML = `<strong>Candidate:</strong> ${state.candName} &nbsp;|&nbsp; <strong>Roll No:</strong> ${state.candRoll} &nbsp;|&nbsp; <strong>Difficulty:</strong> ${state.paper.difficulty}${autoSubmitted ? " &nbsp;|&nbsp; <em>(Auto-submitted)</em>" : ""}`;
    $("rep-timestamp").innerHTML = `Submitted: ${new Date(state.endTimeIso).toLocaleString()}<br />Time Taken: <strong>${formatTime(evData.totalTimeSec)}</strong> / 03:00:00`;

    $("rep-kpis").innerHTML = `
      <div class="kpi-card score"><div class="kpi-val">${evData.totalScore.toFixed(2)}</div><div class="kpi-lbl">Final Score / 100</div></div>
      <div class="kpi-card good"><div class="kpi-val">${evData.correct}</div><div class="kpi-lbl">Correct Answers</div></div>
      <div class="kpi-card bad"><div class="kpi-val">${evData.wrong}</div><div class="kpi-lbl">Wrong Answers</div></div>
      <div class="kpi-card"><div class="kpi-val">${evData.unattempted}</div><div class="kpi-lbl">Unattempted</div></div>
      <div class="kpi-card good"><div class="kpi-val">${evData.accuracy.toFixed(1)}%</div><div class="kpi-lbl">Accuracy</div></div>
      <div class="kpi-card bad"><div class="kpi-val">&minus;${evData.negativeMarks.toFixed(2)}</div><div class="kpi-lbl">Negative Marks</div></div>
    `;

    // Subject Table
    let sHtml = `<tr><th>Subject</th><th>Qs</th><th>Att.</th><th>Correct</th><th>Wrong</th><th>Score / Max</th><th style="width:120px;">Accuracy</th></tr>`;
    Object.entries(evData.bySubj).forEach(([subj, d]) => {
      const acc = d.att ? (d.cor / d.att) * 100 : 0;
      sHtml += `<tr>
        <td class="left"><strong>${subj}</strong></td>
        <td>${d.total}</td><td>${d.att}</td><td style="color:#15803d;font-weight:700;">${d.cor}</td>
        <td style="color:#b91c1c;font-weight:700;">${d.wrg}</td>
        <td><strong>${d.score.toFixed(2)}</strong> / ${d.max}</td>
        <td><div class="bar-bg"><div class="bar-fill" style="width:${acc.toFixed(0)}%;"></div></div><span style="font-size:10.5px;">${acc.toFixed(0)}%</span></td>
      </tr>`;
    });
    $("rep-subj-tbl").innerHTML = sHtml;

    // Type Table
    let tHtml = `<tr><th>Type</th><th>Qs</th><th>Att.</th><th>Correct</th><th>Wrong</th><th>Score / Max</th></tr>`;
    ["MCQ", "MSQ", "NAT"].forEach((t) => {
      const d = evData.byType[t];
      tHtml += `<tr>
        <td><strong>${t}</strong></td><td>${d.total}</td><td>${d.att}</td>
        <td style="color:#15803d;font-weight:700;">${d.cor}</td>
        <td style="color:#b91c1c;font-weight:700;">${d.wrg}</td>
        <td><strong>${d.score.toFixed(2)}</strong> / ${d.max}</td>
      </tr>`;
    });
    $("rep-type-tbl").innerHTML = tHtml;

    const avgSec = Math.round(evData.totalTimeSec / Math.max(1, evData.attempted));
    $("rep-time-box").innerHTML = `
      <strong>Positive Marks:</strong> +${evData.positiveMarks.toFixed(2)} &nbsp;|&nbsp;
      <strong>Negative Marks:</strong> &minus;${evData.negativeMarks.toFixed(2)} &nbsp;|&nbsp;
      <strong>Avg Time / Attempted Q:</strong> ${formatTime(avgSec).slice(3)} (mm:ss)
    `;

    renderReviewList("all");
  }

  function renderReviewList(filter) {
    state.reportFilter = filter;
    const container = $("rep-review-list");
    container.innerHTML = "";
    const filtered = latestEval.rows.filter(({ ev }) => filter === "all" || ev.status === filter);
    if (!filtered.length) {
      container.innerHTML = `<p style="color:#64748b;text-align:center;padding:18px;">No questions match this filter.</p>`;
      return;
    }

    filtered.forEach(({ q, ev, timeSec }) => {
      const card = document.createElement("div");
      card.className = `rev-card ${ev.status}`;
      const badgeColor = ev.status === "correct" ? "#16a34a" : ev.status === "wrong" ? "#dc2626" : "#64748b";
      const badgeText = ev.status === "correct" ? "CORRECT" : ev.status === "wrong" ? "WRONG" : "UNATTEMPTED";
      const optsHtml = (q.type === "MCQ" || q.type === "MSQ")
        ? `<ol type="A" style="margin:6px 0 6px 18px;font-size:13px;">${q.options.map((o) => `<li>${o}</li>`).join("")}</ol>`
        : "";
      const figHtml = q.figure ? `<div class="q-figure-box" style="margin:6px 0;">${q.figure}</div>` : "";
      const tipHtml = q.tip ? `<div class="rev-tip"><strong>Trap / Shortcut:</strong> ${q.tip}</div>` : "";

      card.innerHTML = `
        <div class="rev-head">
          <span>Q.${q.num} &bull; ${q.subject}${q.topic ? " — " + q.topic : ""} (${q.type}, ${q.marks}M)</span>
          <span style="color:${badgeColor};">${badgeText} &nbsp;|&nbsp; Marks: ${ev.awarded >= 0 ? "+" : ""}${ev.awarded.toFixed(2)} &nbsp;|&nbsp; Time: ${formatTime(timeSec).slice(3)}</span>
        </div>
        <div style="font-size:13.5px;line-height:1.5;">${q.stem}</div>
        ${figHtml}${optsHtml}
        <div class="rev-ans-strip">
          <span><strong>Your Response:</strong> <span style="color:${ev.isCorrect ? "#15803d" : "#b91c1c"};font-weight:700;">${ev.userAns}</span></span>
          <span><strong>Correct Answer:</strong> <span style="color:#15803d;font-weight:700;">${q.answer}</span></span>
        </div>
        <div class="rev-sol"><strong>Detailed Solution:</strong> ${q.solution}</div>
        ${tipHtml}
      `;
      container.appendChild(card);
    });
    renderMath(container);
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function initReportButtons() {
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach((b) => {
          b.className = "btn " + (b === btn ? "btn-primary" : "btn-outline");
        });
        renderReviewList(btn.dataset.filter);
      });
    });

    $("btn-dl-pdf").addEventListener("click", () => {
      renderReviewList("all");
      setTimeout(() => window.print(), 250);
    });

    $("btn-dl-csv").addEventListener("click", () => {
      if (!latestEval) return;
      const lines = ["Q.No,Subject,Topic,Type,Max Marks,Status,Your Response,Correct Answer,Marks Awarded,Time(sec)"];
      latestEval.rows.forEach(({ q, ev, timeSec }) => {
        const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
        lines.push([q.num, esc(q.subject), esc(q.topic || ""), q.type, q.marks, ev.status, esc(ev.userAns), esc(q.answer), ev.awarded.toFixed(2), timeSec].join(","));
      });
      lines.push(`,,,,100,TOTAL,,,${latestEval.totalScore.toFixed(2)},${latestEval.totalTimeSec}`);
      downloadFile(`GATE_2027_EC_Mock_${String(state.paper.test_no).padStart(2, "0")}_ResponseSheet.csv`, lines.join("\n"), "text/csv;charset=utf-8");
    });

    $("btn-dl-json").addEventListener("click", () => {
      if (!latestEval) return;
      const payload = {
        exam: `GATE 2027 EC Mock Test ${String(state.paper.test_no).padStart(2, "0")}`,
        difficulty: state.paper.difficulty,
        candidate: state.candName,
        roll_no: state.candRoll,
        submitted_at: state.endTimeIso,
        time_taken_sec: latestEval.totalTimeSec,
        summary: {
          score: Number(latestEval.totalScore.toFixed(2)),
          max_marks: 100,
          positive_marks: Number(latestEval.positiveMarks.toFixed(2)),
          negative_marks: Number(latestEval.negativeMarks.toFixed(2)),
          correct: latestEval.correct,
          wrong: latestEval.wrong,
          unattempted: latestEval.unattempted,
          accuracy_pct: Number(latestEval.accuracy.toFixed(2)),
        },
        subject_wise: latestEval.bySubj,
        type_wise: latestEval.byType,
        responses: latestEval.rows.map(({ q, ev, timeSec }) => ({
          q_no: q.num, subject: q.subject, topic: q.topic || "", type: q.type,
          max_marks: q.marks, status: ev.status, your_response: ev.userAns,
          correct_answer: q.answer, marks_awarded: Number(ev.awarded.toFixed(2)), time_sec: timeSec,
        })),
      };
      downloadFile(`GATE_2027_EC_Mock_${String(state.paper.test_no).padStart(2, "0")}_Report.json`, JSON.stringify(payload, null, 2), "application/json");
    });

    $("btn-dl-html").addEventListener("click", () => {
      if (!latestEval) return;
      renderReviewList("all");
      const css = document.querySelector('link[href="style.css"]');
      const repHtml = $("screen-report").innerHTML;
      const standalone = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>GATE 2027 EC Mock ${state.paper.test_no} Report - ${state.candName}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"><\/script>
<style>body{font-family:'Segoe UI',Arial,sans-serif;margin:0;padding:16px;background:#fff;color:#111}.report-header{background:#7a1c1c;color:#fff;padding:16px 20px;border-radius:6px;margin-bottom:12px}.report-actions,.no-print{display:none!important}.kpi-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-bottom:14px}.kpi-card{border:1px solid #cbd5e1;border-top:4px solid #1e4b85;padding:10px;text-align:center;border-radius:5px}.kpi-val{font-size:20px;font-weight:800}.kpi-lbl{font-size:11px;color:#555}.panel{border:1px solid #cbd5e1;border-radius:6px;padding:14px;margin-bottom:14px}table{width:100%;border-collapse:collapse;font-size:12px}th{background:#1e3a8a;color:#fff;padding:6px;border:1px solid #cbd5e1}td{padding:5px;border:1px solid #cbd5e1;text-align:center}td.left{text-align:left}.bar-bg{background:#e2e8f0;height:8px;border-radius:4px;overflow:hidden}.bar-fill{background:#16a34a;height:100%}.rev-card{border:1px solid #cbd5e1;border-left:5px solid #94a3b8;padding:10px;margin-bottom:10px;border-radius:4px;break-inside:avoid}.rev-card.correct{border-left-color:#16a34a}.rev-card.wrong{border-left-color:#dc2626}.rev-head{display:flex;justify-content:space-between;font-weight:700;font-size:12.5px;margin-bottom:4px}.rev-ans-strip{background:#f8fafc;padding:6px;margin:6px 0;font-size:12px;display:flex;gap:14px}.rev-sol{background:#f0fdf4;border:1px solid #bbf7d0;padding:7px;font-size:12.5px}.rev-tip{background:#fffbeb;border-left:3px solid #d97706;padding:4px 8px;margin-top:5px;font-size:12px}.q-figure-box{text-align:center}</style></head>
<body>${repHtml}<script>document.addEventListener("DOMContentLoaded",function(){if(window.renderMathInElement)renderMathInElement(document.body,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false});});<\/script></body></html>`;
      downloadFile(`GATE_2027_EC_Mock_${String(state.paper.test_no).padStart(2, "0")}_CompleteReport.html`, standalone, "text/html;charset=utf-8");
    });

    $("btn-retake").addEventListener("click", () => {
      updatePaperPreview();
      showScreen("screen-login");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanding();
    initInstructions();
    initExamButtons();
    initCalculator();
    initReportButtons();
  });
})();
