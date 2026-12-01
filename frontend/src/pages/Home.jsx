import React from "react";
import { Link } from "react-router-dom";
import { User, Reply, Tool } from "../components/Transcript";
import Boot from "../components/Boot";
import { useContent, links, slug } from "../content";
export default function Home() {
  const projects = useContent("projects");
  return (
    <Boot
      prompt="whoami"
      verb="Recalling"
      think={600}
      steps={[
        ["read", "headshot.png", "image", 500],
        ["read", "about.md", "3 lines", 450],
        ["bash", "ls ~/projects", `${projects.length} entries`, 550],
      ]}
    >
      <div className="transcript">
        <User>whoami</User>
        <Tool name="read" args="headshot.png" meta="image" open>
          <img className="headshot" src="/headshot.png" alt="Luke Sheely" />
        </Tool>
        <Reply>
          <p>
            Hi, I’m Luke Sheely. I’m a computer science student at Western
            Washington University, focused on machine learning and full-stack
            development.
          </p>
        </Reply>
        <User>ls ~/projects</User>
        <Tool name="bash" args="ls ~/projects" meta={`${projects.length} entries`}>
          <ul className="ls">
            {projects.map((p) => (
              <li key={p.id}>
                <Link to={`/projects#${slug(p)}`}>{slug(p)}/</Link>
                <span className="dim">{p.tech_stack}</span>
              </li>
            ))}
          </ul>
        </Tool>
        <Reply>
          <p>
            Details for each are under <Link to="/projects">/projects</Link>.
          </p>
        </Reply>
        <User>how do I reach you?</User>
        <Reply>
          <p>
            Email <a href={`mailto:${links.email}`}>{links.email}</a> or{" "}
            <a href={`mailto:${links.personalEmail}`}>
              {links.personalEmail}
            </a>
            , find me on{" "}
            <a href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>{" "}
            or{" "}
            <a href={links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            , or type a message below and send it from{" "}
            <Link to="/contact">/contact</Link>.
          </p>
        </Reply>
      </div>
    </Boot>
  );
}
