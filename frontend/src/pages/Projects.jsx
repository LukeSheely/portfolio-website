import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { User, Reply } from "../components/Transcript";
import Project from "../components/Project";
import Boot from "../components/Boot";
import { useContent, slug } from "../content";
export default function Projects() {
  const projects = useContent("projects");
  const { hash } = useLocation();
  const target = hash.slice(1);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (ready && target) document.getElementById(target)?.scrollIntoView();
  }, [ready, target]);
  return (
    <Boot
      prompt="/projects"
      verb="Indexing"
      steps={[
        ["glob", "projects/*.md", `${projects.length} files`, 450],
        ...projects.map((p) => [
          "read",
          `projects/${slug(p)}.md`,
          `${p.description.split(" ").length} words`,
          280,
        ]),
      ]}
      onDone={() => setReady(true)}
    >
      <div className="transcript">
        <User>/projects</User>
        <Reply>
          <p>Read {projects.length} files.</p>
        </Reply>
        {projects.map((p) => (
          <Project key={p.id} project={p} open={!target || target === slug(p)} />
        ))}
      </div>
    </Boot>
  );
}
