"use client";

import { useState } from "react";
import projectData from "@/data/projects.json";

// Project data lives in src/data/projects.json.
// The first project with an "image" is shown large at the top.
// "featured": true puts a project under Selected projects,
// "status": "ongoing" under In progress; the rest go under Earlier projects.
type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  status?: string;
  award?: string;
  image?: string;
  imageCaption?: string;
};

const projects: Project[] = projectData;

const highlight = projects.find((p) => p.image);
const rest = projects.filter((p) => p !== highlight);
const selected = rest.filter((p) => p.featured);
const inProgress = rest.filter((p) => !p.featured && p.status === "ongoing");
const earlier = rest.filter((p) => !p.featured && p.status !== "ongoing");

function ProjectLinks({ project }: { project: Project }) {
  return (
    <span className="flex shrink-0 gap-4 text-sm">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Code
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Demo
        </a>
      )}
    </span>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="border-t border-line py-6 first:border-t-0 first:pt-0">
      <div className="flex items-baseline justify-between gap-6">
        <h4 className="font-medium text-ink">{project.title}</h4>
        <ProjectLinks project={project} />
      </div>
      <p className="text-[15px] text-muted">
        {project.subtitle}
        {project.status === "ongoing" && " · In progress"}
      </p>
      <p className="mt-2 text-[15px] leading-relaxed">{project.description}</p>
      <p className="mt-2 font-mono text-xs text-muted">
        {project.tags.join(" · ")}
      </p>
    </li>
  );
}

function Group({ title, items }: { title: string; items: Project[] }) {
  if (items.length === 0) return null;
  return (
    <div className="mt-14">
      <h3 className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-muted">
        {title}
      </h3>
      <ul>
        {items.map((p) => (
          <ProjectRow key={p.id} project={p} />
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  const [showEarlier, setShowEarlier] = useState(false);

  return (
    <section id="projects" className="border-t border-line py-14">
      <h2 className="mb-8 font-serif text-2xl font-semibold text-ink">
        Projects
      </h2>

      {highlight && (
        <article className="grid gap-6 sm:grid-cols-2 sm:gap-8">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={highlight.image}
              alt={highlight.imageCaption ?? highlight.title}
              width={720}
              height={540}
              className="aspect-[4/3] w-full rounded-sm border border-line object-cover"
            />
            {highlight.imageCaption && (
              <figcaption className="mt-2 text-xs text-muted">
                {highlight.imageCaption}
              </figcaption>
            )}
          </figure>
          <div>
            {highlight.award && (
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                {highlight.award}
              </p>
            )}
            <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
              {highlight.title}
            </h3>
            <p className="text-[15px] text-muted">{highlight.subtitle}</p>
            <p className="mt-4 text-[15px] leading-relaxed">
              {highlight.description}
            </p>
            <p className="mt-3 font-mono text-xs text-muted">
              {highlight.tags.join(" · ")}
            </p>
            <div className="mt-4">
              <ProjectLinks project={highlight} />
            </div>
          </div>
        </article>
      )}

      <Group title="Selected projects" items={selected} />
      <Group title="In progress" items={inProgress} />

      {earlier.length > 0 && (
        <div className="mt-14">
          <button
            type="button"
            onClick={() => setShowEarlier((v) => !v)}
            aria-expanded={showEarlier}
            className="font-mono text-xs font-medium uppercase tracking-widest text-muted transition-colors hover:text-ink"
          >
            {showEarlier ? "Hide" : "Show"} earlier projects ({earlier.length})
          </button>
          {showEarlier && (
            <ul className="mt-6">
              {earlier.map((p) => (
                <ProjectRow key={p.id} project={p} />
              ))}
            </ul>
          )}
        </div>
      )}

      <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
        <a
          href="https://github.com/StudentInTW"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          More code on GitHub
        </a>
        <a
          href="https://www.notion.so/ML-notes-2425513352da800693def5a0837f3932"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          My machine learning notes
        </a>
      </p>
    </section>
  );
}
