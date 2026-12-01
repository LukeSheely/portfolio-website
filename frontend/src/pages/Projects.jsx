import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { User, Reply } from "../components/Transcript";
import Project from "../components/Project";
import { useContent, slug } from "../content";
export default function Projects() {
  const projects = useContent("projects");
  const { hash } = useLocation();
  const target = hash.slice(1);
  useEffect(() => {
    if (target) document.getElementById(target)?.scrollIntoView();
  }, [target]);
  return (
    <div className="transcript">
      <User>/projects</User>
      <Reply>
        <p>Read {projects.length} files.</p>
      </Reply>
      {projects.map((p) => (
        <Project key={p.id} project={p} open={!target || target === slug(p)} />
      ))}
    </div>
  );
}
