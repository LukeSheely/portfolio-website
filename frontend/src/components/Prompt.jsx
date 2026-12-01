import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
export const commands = [
  ["/home", "who I am"],
  ["/projects", "things I've built"],
  ["/contact", "send me a message"],
  ["/theme", "toggle light/dark"],
  ["/help", "list commands"],
];
// The input box. Slash commands navigate; anything else becomes a message
// prefilled on the contact page.
export default function Prompt({ toggleTheme }) {
  const navigate = useNavigate();
  const input = useRef(null);
  const [value, setValue] = useState("");
  const [output, setOutput] = useState(null);
  useEffect(() => {
    const focus = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && !/INPUT|TEXTAREA/.test(tag)) {
        e.preventDefault();
        input.current?.focus();
        setValue("/");
      }
    };
    window.addEventListener("keydown", focus);
    return () => window.removeEventListener("keydown", focus);
  }, []);
  function run(e) {
    e.preventDefault();
    const text = value.trim();
    setValue("");
    setOutput(null);
    if (!text) return;
    if (!text.startsWith("/")) {
      navigate("/contact", { state: { message: text } });
      return;
    }
    const cmd = text.split(/\s+/)[0].toLowerCase();
    if (cmd === "/help") setOutput("help");
    else if (cmd === "/theme") toggleTheme();
    else if (cmd === "/home") navigate("/");
    else if (cmd === "/projects" || cmd === "/contact") navigate(cmd);
    else setOutput(`Unknown command ${cmd}. Try /help.`);
  }
  function complete(e) {
    if (e.key === "Escape") setOutput(null);
    if (e.key !== "Tab" || !value.startsWith("/")) return;
    const matches = commands.filter(([c]) => c.startsWith(value.toLowerCase()));
    if (matches.length === 0) return;
    e.preventDefault();
    if (matches.length === 1) setValue(matches[0][0]);
    else setOutput("help");
  }
  return (
    <div className="prompt">
      {output && (
        <div className="prompt-output" role="status">
          {output === "help" ? (
            <dl>
              {commands.map(([c, d]) => (
                <React.Fragment key={c}>
                  <dt>{c}</dt>
                  <dd>{d}</dd>
                </React.Fragment>
              ))}
            </dl>
          ) : (
            <p className="error">{output}</p>
          )}
        </div>
      )}
      <form className="prompt-box" onSubmit={run}>
        <label htmlFor="prompt-input" className="caret">
          &gt;
        </label>
        <input
          id="prompt-input"
          ref={input}
          value={value}
          autoComplete="off"
          spellCheck="false"
          placeholder="Type /help, or a message for Luke"
          aria-label="Command or message"
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={complete}
        />
      </form>
    </div>
  );
}
