import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
export const commands = [
  ["/home", "who I am"],
  ["/projects", "things I've built"],
  ["/contact", "send me a message"],
  ["/help", "list commands"],
];
// The input box. Slash commands navigate; anything else becomes a message
// prefilled on the contact page. While a command is being typed, matching
// commands are suggested above the box.
export default function Prompt() {
  const navigate = useNavigate();
  const input = useRef(null);
  const [value, setValue] = useState("");
  const [output, setOutput] = useState(null);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [selected, setSelected] = useState(0);
  const suggestions = /^\/\S*$/.test(value)
    ? commands.filter(([c]) => c.startsWith(value.toLowerCase()))
    : [];
  const open = focused && !dismissed && suggestions.length > 0;
  useEffect(() => {
    const focus = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && !/INPUT|TEXTAREA/.test(tag)) {
        e.preventDefault();
        input.current?.focus();
        update("/");
      }
    };
    window.addEventListener("keydown", focus);
    return () => window.removeEventListener("keydown", focus);
  }, []);
  function update(text) {
    setValue(text);
    setSelected(0);
    setDismissed(false);
  }
  function run(text) {
    text = text.trim();
    update("");
    setOutput(null);
    if (!text) return;
    if (!text.startsWith("/")) {
      navigate("/contact", { state: { message: text } });
      return;
    }
    const cmd = text.split(/\s+/)[0].toLowerCase();
    if (cmd === "/help") setOutput("help");
    else if (cmd === "/home") navigate("/");
    else if (cmd === "/projects" || cmd === "/contact") navigate(cmd);
    else setOutput(`Unknown command ${cmd}. Try /help.`);
  }
  function keyDown(e) {
    if (e.key === "Escape") {
      setDismissed(true);
      setOutput(null);
      return;
    }
    if (!open) return;
    const move = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (move) {
      e.preventDefault();
      setSelected((selected + move + suggestions.length) % suggestions.length);
    } else if (e.key === "Tab" && value !== suggestions[selected][0]) {
      e.preventDefault();
      update(suggestions[selected][0]);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(suggestions[selected][0]);
    }
  }
  return (
    <div className="prompt">
      {open && (
        <ul className="suggestions" id="prompt-suggestions" role="listbox">
          {suggestions.map(([c, d], i) => (
            <li
              key={c}
              id={`suggestion-${i}`}
              role="option"
              aria-selected={i === selected}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setSelected(i)}
              onClick={() => run(c)}
            >
              <span className="command">{c}</span>
              <span className="dim">{d}</span>
            </li>
          ))}
        </ul>
      )}
      {output && !open && (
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
      <form
        className="prompt-box"
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
      >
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
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="prompt-suggestions"
          aria-activedescendant={open ? `suggestion-${selected}` : undefined}
          onChange={(e) => update(e.target.value)}
          onKeyDown={keyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </form>
    </div>
  );
}
