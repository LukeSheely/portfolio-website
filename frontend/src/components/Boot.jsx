import React, { useEffect, useState } from "react";
import { User } from "./Transcript";
const MIN_MS = 2000;
const MAX_MS = 2800;
const THINK = ["·", "✢", "✳", "✶", "✻", "✽", "✻", "✶", "✳", "✢"];
const RUN = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const reduced = () =>
  typeof matchMedia === "function" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
const between = (lo, hi) => lo + Math.random() * (hi - lo);
// Real tool calls never take the same time twice: each step's duration is
// stretched or squeezed, now and then one hangs noticeably longer, and the
// "model" sometimes pauses between calls. Returns [start, end] per step plus
// the total, scaled so the whole run lands between MIN_MS (give or take) and
// MAX_MS.
function schedule(think, steps) {
  let t = think * between(0.5, 1.3);
  const spans = steps.map(([, , , ms], i) => {
    const gap = i > 0 && Math.random() < 0.4 ? between(60, 320) : 0;
    const slow = Math.random() < 0.15 ? between(1.6, 2.6) : 1;
    const start = t + gap;
    t = start + Math.max(120, ms * between(0.4, 1.2) * slow);
    return [start, t];
  });
  t += between(120, 280);
  const floor = MIN_MS * between(1, 1.15);
  const scale = t < floor ? floor / t : Math.min(1, MAX_MS / t);
  return {
    spans: spans.map(([a, b]) => [a * scale, b * scale]),
    total: t * scale,
  };
}
// Plays a short fake agent run (thinking, then tool calls finishing one by
// one) before rendering the page. `steps` are [name, args, result, ms], with
// ms the typical duration of that call.
export default function Boot({ prompt, verb, think = 500, steps, onDone, children }) {
  const [done, setDone] = useState(reduced);
  const [elapsed, setElapsed] = useState(0);
  const [{ spans, total }] = useState(() => schedule(think, steps));
  useEffect(() => {
    if (done) {
      onDone?.();
      return;
    }
    const start = performance.now();
    const tick = setInterval(() => {
      const t = performance.now() - start;
      if (t >= total) setDone(true);
      else setElapsed(t);
    }, 40);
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
  // Steps that have started; the content can grow if fresher data arrives
  // mid-run, so steps without a scheduled span simply never appear.
  const shown = spans.filter(([start]) => elapsed >= start).length;
  const frame = Math.floor(elapsed / 80);
  return (
    <div className="transcript boot" aria-busy="true" onClick={() => setDone(true)}>
      <User>{prompt}</User>
      {shown > 0 && (
        <div className="boot-steps">
          {steps.slice(0, shown).map(([name, args, result], i) => {
            const finished = elapsed >= spans[i][1];
            return (
              <div className="tool-head" key={i}>
                <span className={finished ? "success" : "tool-name"}>
                  {finished ? "✓" : RUN[frame % RUN.length]}
                </span>
                <span className="tool-name">{name}</span>
                <span className="tool-args">{args}</span>
                {finished && <span className="tool-meta">{result}</span>}
              </div>
            );
          })}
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
