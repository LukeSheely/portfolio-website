import React, { useEffect, useState } from "react";
import { User } from "./Transcript";
const MAX_MS = 2800;
const THINK = ["·", "✢", "✳", "✶", "✻", "✽", "✻", "✶", "✳", "✢"];
const RUN = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const reduced = () =>
  typeof matchMedia === "function" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
// Plays a short fake agent run (thinking, then tool calls finishing one by
// one) before rendering the page. `steps` are [name, args, result, ms];
// durations are scaled down so the whole thing never exceeds MAX_MS.
export default function Boot({ prompt, verb, think = 500, steps, onDone, children }) {
  const [done, setDone] = useState(reduced);
  const [elapsed, setElapsed] = useState(0);
  const total = think + steps.reduce((sum, s) => sum + s[3], 0);
  const scale = Math.min(1, MAX_MS / total);
  useEffect(() => {
    if (done) {
      onDone?.();
      return;
    }
    const start = performance.now();
    const tick = setInterval(() => {
      const t = performance.now() - start;
      if (t >= total * scale) setDone(true);
      else setElapsed(t);
    }, 80);
    const skip = (e) => {
      if (e.key === "Escape") setDone(true);
    };
    window.addEventListener("keydown", skip);
    return () => {
      clearInterval(tick);
      window.removeEventListener("keydown", skip);
    };
  }, [done]);
  if (done) return children;
  // Index of the step currently running; -1 while still thinking.
  let current = -1;
  let edge = think * scale;
  while (current < steps.length - 1 && elapsed >= edge) {
    current++;
    edge += steps[current][3] * scale;
  }
  const frame = Math.floor(elapsed / 80);
  return (
    <div className="transcript boot" aria-busy="true" onClick={() => setDone(true)}>
      <User>{prompt}</User>
      {current >= 0 && (
        <div className="boot-steps">
          {steps.slice(0, current + 1).map(([name, args, result], i) => (
            <div className="tool-head" key={i}>
              <span className={i < current ? "success" : "tool-name"}>
                {i < current ? "✓" : RUN[frame % RUN.length]}
              </span>
              <span className="tool-name">{name}</span>
              <span className="tool-args">{args}</span>
              {i < current && <span className="tool-meta">{result}</span>}
            </div>
          ))}
        </div>
      )}
      <p className="boot-status">
        <span className="spinner">{THINK[frame % THINK.length]}</span> {verb}…{" "}
        <span className="dim">
          ({(elapsed / 1000).toFixed(1)}s · esc to skip)
        </span>
      </p>
    </div>
  );
}
