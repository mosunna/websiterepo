"use client";

import { useEffect, useState } from "react";

/**
 * Types `text` out one character at a time with a blinking cursor.
 *
 * Two details that are easy to get wrong:
 *
 * 1. The full text is always in the DOM inside an `sr-only` span. Without
 *    it, screen readers announce every partial string ("h… hi… hi,…") and
 *    search engines / link previews see an empty <h1>. The animated span
 *    is aria-hidden so it is never read.
 *
 * 2. `min-h-[1.15em]` reserves the line before any characters exist, so
 *    the rest of the hero does not jump as the name grows.
 */
export function TypedHeading({ text }: { text: string }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    // Every setShown happens inside a timer callback, never in the effect
    // body — synchronous setState in an effect triggers cascading renders
    // and is a lint error under the React Compiler rules.
    const step = () => {
      index = reduced ? text.length : index + 1;
      setShown(text.slice(0, index));

      if (index < text.length) {
        // Jitter between characters — constant-speed typing reads robotic.
        timer = setTimeout(step, 55 + Math.random() * 65);
      }
    };

    // A short beat before it starts, so the page settles first.
    timer = setTimeout(step, reduced ? 0 : 450);

    return () => clearTimeout(timer);
  }, [text]);

  return (
    <h1 className="min-h-[1.15em] font-mono text-[clamp(30px,6vw,58px)] leading-[1.15] font-normal tracking-tight">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
      <span aria-hidden="true" className="cursor-blink" />
    </h1>
  );
}
