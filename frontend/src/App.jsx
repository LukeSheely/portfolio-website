import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
} from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Prompt from "./components/Prompt";
import { User, Reply } from "./components/Transcript";
import { links } from "./content";
const pages = [
  ["/", "home"],
  ["/projects", "projects"],
  ["/contact", "contact"],
];
function Shell() {
  const location = useLocation();
  const { pathname } = location;
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("appearance")
        ? localStorage.getItem("appearance") === "dark"
        : !matchMedia("(prefers-color-scheme: light)").matches;
    } catch {
      return true;
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("appearance", dark ? "dark" : "light");
    } catch {}
  }, [dark]);
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
    document.title = `${pathname === "/" ? "Portfolio" : pathname.slice(1).replace(/^./, (c) => c.toUpperCase())} — Luke Sheely`;
  }, [pathname]);
  return (
    <div className="harness">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="banner">
        <Link to="/" className="brand">
          lukesheely
        </Link>
        <span className="dim">
          {" "}
          · computer science @ WWU · type <kbd>/help</kbd> for commands
        </span>
      </header>
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact key={location.key} />} />
          <Route
            path="*"
            element={
              <div className="transcript">
                <User>{pathname}</User>
                <Reply>
                  <p className="error">Error: no such route {pathname}</p>
                  <p>
                    Try <Link to="/">/home</Link>.
                  </p>
                </Reply>
              </div>
            }
          />
        </Routes>
      </main>
      <footer className="dock">
        <Prompt toggleTheme={() => setDark(!dark)} />
        <div className="status">
          <span className="cwd">
            ~/lukesheely{pathname === "/" ? "" : pathname}
          </span>
          <nav aria-label="Main navigation">
            {pages.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"}>
                {label}
              </NavLink>
            ))}
            <a href={links.github} target="_blank" rel="noreferrer">
              github↗
            </a>
            <button
              onClick={() => setDark(!dark)}
              aria-label={`Switch to ${dark ? "light" : "dark"} appearance`}
            >
              {dark ? "light" : "dark"}
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
