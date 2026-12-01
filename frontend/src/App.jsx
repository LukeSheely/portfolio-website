import React, { useEffect } from "react";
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
import Boot from "./components/Boot";
import { links } from "./content";
const pages = [
  ["/", "home"],
  ["/projects", "projects"],
  ["/contact", "contact"],
];
function Shell() {
  const location = useLocation();
  const { pathname } = location;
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
              <Boot
                key={pathname}
                prompt={pathname}
                verb="Searching"
                think={400}
                steps={[
                  ["bash", "ls routes/", "3 routes", 500],
                  ["grep", `"${pathname}" routes/`, "no matches", 600],
                ]}
              >
                <div className="transcript">
                  <User>{pathname}</User>
                  <Reply>
                    <p className="error">Error: no such route {pathname}</p>
                    <p>
                      Try <Link to="/">/home</Link>.
                    </p>
                  </Reply>
                </div>
              </Boot>
            }
          />
        </Routes>
      </main>
      <footer className="dock">
        <Prompt />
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
