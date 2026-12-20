"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type Token = { text: string; tone?: "keyword" | "key" | "string" };

/** The snippet, split into coloured tokens. Module level: built once. */
const TOKENS: Token[] = [
  { text: "const", tone: "keyword" },
  { text: " engineer = {\n  " },
  { text: "name", tone: "key" },
  { text: ": " },
  { text: '"Isabelle Pinheiro"', tone: "string" },
  { text: ",\n  " },
  { text: "stack", tone: "key" },
  { text: ": {\n    " },
  { text: "frontend", tone: "key" },
  { text: ": [" },
  { text: '"React"', tone: "string" },
  { text: ", " },
  { text: '"Next.js"', tone: "string" },
  { text: ", " },
  { text: '"TypeScript"', tone: "string" },
  { text: "],\n    " },
  { text: "backend", tone: "key" },
  { text: ": [" },
  { text: '"Node.js"', tone: "string" },
  { text: ", " },
  { text: '"PostgreSQL"', tone: "string" },
  { text: "],\n  },\n  " },
  { text: "hobbies", tone: "key" },
  { text: ": [\n    " },
  { text: '"read 📚"', tone: "string" },
  { text: ", " },
  { text: '"travel ✈️"', tone: "string" },
  { text: ",\n    " },
  { text: '"cook 🍳"', tone: "string" },
  { text: ", " },
  { text: '"play piano 🎹"', tone: "string" },
  { text: ",\n  ],\n};" },
];

const TONE_CLASS = {
  keyword: "text-code-string",
  key: "text-code-key",
  string: "text-code-string",
} as const;

/** Split into user-perceived characters, so an emoji is typed as one keystroke. */
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
const GRAPHEMES = TOKENS.map((token) => Array.from(segmenter.segment(token.text), (s) => s.segment));
const TOTAL = GRAPHEMES.reduce((sum, chars) => sum + chars.length, 0);

const START_DELAY_MS = 500;
const KEYSTROKE_MS = 26;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeToMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** Renders the first `count` characters of the snippet with syntax colours. */
function renderTokens(count: number) {
  let remaining = count;
  return TOKENS.map((token, index) => {
    if (remaining <= 0) return null;
    const chars = GRAPHEMES[index];
    const visible = chars.length <= remaining ? token.text : chars.slice(0, remaining).join("");
    remaining -= chars.length;
    return token.tone ? (
      <span key={index} className={TONE_CLASS[token.tone]}>{visible}</span>
    ) : (
      visible
    );
  });
}

const fullCode = renderTokens(TOTAL);

/**
 * A code snippet that types itself out once.
 *
 * - The full snippet is always rendered underneath (transparent), so the card
 *   keeps its final size from the first paint: no layout shift.
 * - Screen readers and crawlers read that full snippet; the animated layer is
 *   decorative and hidden from them.
 * - With reduced motion, the snippet appears complete and the caret doesn't blink.
 */
export function TypingCode() {
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    let typedSoFar = 0;
    const step = () => {
      typedSoFar += 1;
      setTyped(typedSoFar);
      if (typedSoFar < TOTAL) timer = setTimeout(step, KEYSTROKE_MS);
    };
    let timer = setTimeout(step, START_DELAY_MS);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const count = reducedMotion ? TOTAL : typed;
  const done = count >= TOTAL;

  return (
    <pre className="relative font-mono">
      {/* Full snippet: reserves the space and is what assistive tech reads. */}
      <code className="typing-ghost opacity-0">{fullCode}</code>
      <code aria-hidden="true" className="absolute inset-0">
        {renderTokens(count)}
        <span className={done ? "caret caret-blink" : "caret"} />
      </code>
    </pre>
  );
}
