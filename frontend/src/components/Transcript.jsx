import React from "react";
// Building blocks for pages written as an agent session transcript.
export function User({ children }) {
  return (
    <p className="turn-user">
      <span className="caret" aria-hidden="true">
        &gt;
      </span>{" "}
      {children}
    </p>
  );
}
export function Reply({ children }) {
  return (
    <div className="turn-reply">
      <span className="bullet" aria-hidden="true">
        ●
      </span>
      <div>{children}</div>
    </div>
  );
}
// A tool call. Collapsible when given `open` (true/false), static otherwise.
export function Tool({ name, args, meta, open, id, children }) {
  const head = (
    <>
      <span className="tool-name">{name}</span>
      <span className="tool-args">{args}</span>
      {meta && <span className="tool-meta">{meta}</span>}
    </>
  );
  if (open === undefined)
    return (
      <div className="tool" id={id}>
        <div className="tool-head">{head}</div>
        {children && <div className="tool-body">{children}</div>}
      </div>
    );
  return (
    <details className="tool" id={id} open={open}>
      <summary className="tool-head">{head}</summary>
      <div className="tool-body">{children}</div>
    </details>
  );
}
