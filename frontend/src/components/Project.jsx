import React, { useState } from "react";
import { Tool } from "./Transcript";
import { category, slug } from "../content";
// Real screenshots and plots only; projects without one simply have no artwork.
// Images wider than the frame (charts) are shown whole so their axes survive;
// anything else fills the frame.
function ProjectArt({ project }) {
  const [fit, setFit] = useState("cover");
  if (!project.image_url) return null;
  return (
    <div className="project-art">
      <img
        src={project.image_url}
        alt=""
        loading="lazy"
        style={{ objectFit: fit }}
        onLoad={(e) => {
          const { naturalWidth: w, naturalHeight: h, parentElement } = e.currentTarget;
          if (w / h > parentElement.clientWidth / parentElement.clientHeight)
            setFit("contain");
        }}
      />
    </div>
  );
}
export default function Project({ project, open }) {
  return (
    <Tool
      id={slug(project)}
      name="read"
      args={`projects/${slug(project)}.md`}
      meta={category(project)}
      open={open}
    >
      <h2 className="project-title"># {project.title}</h2>
      <p>{project.description}</p>
      <p className="dim">stack: {project.tech_stack}</p>
      <ProjectArt project={project} />
      {(project.live_url || project.github_url) && (
        <p className="links">
          {project.live_url && (
            <a href={project.live_url} target="_blank" rel="noreferrer">
              [open project ↗]
            </a>
          )}
          {project.github_url && (
            <a href={project.github_url} target="_blank" rel="noreferrer">
              [source ↗]
            </a>
          )}
        </p>
      )}
    </Tool>
  );
}
