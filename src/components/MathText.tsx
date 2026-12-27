"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { type: "text"; content: string }
  | { type: "inline-math"; content: string }
  | { type: "display-math"; content: string }
  | { type: "bold"; content: string }
  | { type: "code"; content: string };

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lsquo;|&rsquo;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&minus;/g, "−")
    .replace(/&times;/g, "×")
    .replace(/&hellip;/g, "…")
    .replace(/&deg;/g, "°")
    .replace(/&Omega;/g, "Ω")
    .replace(/&mu;/g, "μ")
    .replace(/&pi;/g, "π");
}

function tokenize(rawInput: string): Segment[] {
  const input = decodeHtmlEntities(rawInput || "");
  const segments: Segment[] = [];
  const regex =
    /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+?\$|\*\*[^*]+?\*\*|`[^`]+?`)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIdx) {
      segments.push({ type: "text", content: input.slice(lastIdx, match.index) });
    }
    const token = match[0];
    if (token.startsWith("$$") && token.endsWith("$$")) {
      segments.push({ type: "display-math", content: token.slice(2, -2) });
    } else if (token.startsWith("$") && token.endsWith("$")) {
      segments.push({ type: "inline-math", content: token.slice(1, -1) });
    } else if (token.startsWith("**") && token.endsWith("**")) {
      segments.push({ type: "bold", content: token.slice(2, -2) });
    } else if (token.startsWith("`") && token.endsWith("`")) {
      segments.push({ type: "code", content: token.slice(1, -1) });
    }
    lastIdx = match.index + token.length;
  }

  if (lastIdx < input.length) {
    segments.push({ type: "text", content: input.slice(lastIdx) });
  }
  return segments;
}

export function MathText({ text, className = "" }: MathTextProps) {
  const rendered = useMemo(() => {
    const tokens = tokenize(text || "");
    return tokens.map((seg, idx) => {
      if (seg.type === "display-math") {
        try {
          const html = katex.renderToString(seg.content.trim(), {
            displayMode: true,
            throwOnError: false,
            strict: false,
          });
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch {
          return <span key={idx}>{seg.content}</span>;
        }
      }
      if (seg.type === "inline-math") {
        try {
          const html = katex.renderToString(seg.content.trim(), {
            displayMode: false,
            throwOnError: false,
            strict: false,
          });
          return <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />;
        } catch {
          return <span key={idx}>{seg.content}</span>;
        }
      }
      if (seg.type === "bold") {
        return (
          <strong key={idx} className="font-semibold text-[#111827]">
            {seg.content}
          </strong>
        );
      }
      if (seg.type === "code") {
        return (
          <code
            key={idx}
            className="rounded bg-[#EAF2F8] px-1.5 py-0.5 font-mono text-[0.92em] text-[#17365D]"
          >
            {seg.content}
          </code>
        );
      }
      return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
    });
  }, [text]);

  return <span className={className}>{rendered}</span>;
}
