import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { submitContact } from "../api";
import { links } from "../content";
import { User, Reply, Tool } from "../components/Transcript";
import Boot from "../components/Boot";
export default function Contact() {
  const { state } = useLocation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: state?.message || "",
  });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const result = await submitContact(form);
      if (result.error) throw new Error(result.error);
      if (!result.message)
        throw new Error(
          "Your message could not be confirmed. Please try again.",
        );
      setStatus({ type: "success", text: result.message });
      setForm({ name: "", email: "", message: "" });
    } catch (e) {
      setStatus({
        type: "error",
        text: e.message || "Could not send your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <Boot
      prompt={state?.message || "/contact"}
      verb={state?.message ? "Drafting" : "Connecting"}
      steps={[
        ["grep", "-r \"@\" ~/contact", "4 matches", 450],
        ["cat", "contact.txt", "4 lines", 400],
        ["load", "send_message", "ready", 550],
      ]}
    >
      <div className="transcript">
        <User>{state?.message || "/contact"}</User>
        <Reply>
          <p>
            {state?.message
              ? "Add your name and email and I’ll send that to Luke."
              : "Reach Luke directly, or send a message from here."}
          </p>
        </Reply>
        <Tool name="cat" args="contact.txt">
          <dl className="kv">
            <dt>email</dt>
            <dd>
              <a href={`mailto:${links.email}`}>{links.email}</a>
            </dd>
            <dt>email</dt>
            <dd>
              <a href={`mailto:${links.personalEmail}`}>{links.personalEmail}</a>
            </dd>
            <dt>linkedin</dt>
            <dd>
              <a href={links.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/luke-sheely
              </a>
            </dd>
            <dt>github</dt>
            <dd>
              <a href={links.github} target="_blank" rel="noreferrer">
                github.com/LukeSheely
              </a>
            </dd>
          </dl>
        </Tool>
        <Tool
          name="send_message"
          args="to: Luke"
          meta={submitting ? "running…" : status?.type === "success" ? "done" : null}
        >
          <form className="contact-form" onSubmit={submit}>
            {[
              ["name", "name", "text"],
              ["email", "email", "email", "you@example.com"],
              ["message", "message", "textarea", "What’s on your mind?"],
            ].map(([name, label, type, placeholder]) => (
              <div className="field" key={name}>
                <label htmlFor={name}>{label}:</label>
                {type === "textarea" ? (
                  <textarea
                    id={name}
                    name={name}
                    required
                    rows={5}
                    value={form[name]}
                    placeholder={placeholder}
                    onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                  />
                ) : (
                  <input
                    id={name}
                    name={name}
                    autoComplete={name}
                    required
                    type={type}
                    placeholder={placeholder}
                    value={form[name]}
                    onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                  />
                )}
              </div>
            ))}
            <button className="button" disabled={submitting}>
              {submitting ? "[ sending… ]" : "[ send ]"}
            </button>
            {status && (
              <p role="status" className={status.type}>
                {status.type === "success" ? "✓ " : "✗ "}
                {status.text}
              </p>
            )}
          </form>
        </Tool>
      </div>
    </Boot>
  );
}
