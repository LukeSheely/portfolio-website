
## Agent-harness interface

The frontend is styled as a barebones terminal coding agent: monospace type, each page written as a session transcript (`>` user turns, `●` replies, and collapsible tool calls like `read projects/<slug>.md`), a prompt box pinned to the bottom, and a status line with the current path and navigation. The transcript primitives live in `src/components/Transcript.jsx`.

The prompt (`src/components/Prompt.jsx`) accepts `/home`, `/projects`, `/contact`, and `/help`. Typing `/` opens a list of matching commands that narrows as you type: arrow keys move the highlight, Tab fills it in, Enter or a click runs it, and Esc closes the list. Pressing `/` anywhere focuses the prompt. Anything that isn't a slash command opens Contact with the text prefilled as the message. `/projects#<slug>` opens just that project. The site is dark only; reduced motion disables the transcript fade-in.

Committed snapshots in `frontend/src/data/` provide immediate content while the API loads and a fallback if it is unavailable. `npm run build` refreshes these snapshots from `backend/data/` when the backend directory is present; frontend-only deployments use the committed snapshots. The API remains authoritative when reachable. Refresh the snapshots when publishing content changes in a frontend-only checkout.

Verification: production Vite build, desktop and 390px mobile browser checks, prompt commands, and project deep links. Live AWS SES delivery is not part of local verification.

The public site now contains Home, Projects, and Contact only. Contact links (email, LinkedIn, GitHub) are defined once in `src/content.js`. Admin and Interests pages and their API registrations have been removed. Edit project content directly in `backend/data/projects.json`.
