"use client";

import { useLayoutEffect, useRef } from "react";
import { projects, type Project } from "@/utils/profile";

interface ProjectDetailsProps {
  project: Project;
  onSelect: (project: Project) => void;
  onClose: () => void;
}

export default function ProjectDetails({ project, onSelect, onClose }: ProjectDetailsProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const index = projects.indexOf(project);

  useLayoutEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    return () => panel.close();
  }, []);

  function step(offset: number) {
    onSelect(projects[(index + offset + projects.length) % projects.length]);
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-auto w-[min(680px,94vw)] max-h-[92dvh] overflow-hidden rounded-2xl border border-white/15 bg-[#1c1c1e] text-white shadow-2xl backdrop:bg-black/35 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[91dvh] flex-col">
        <header className="grid grid-cols-[1fr_auto_1fr] items-center bg-[#2a2a2c] px-3 py-2 border-b border-white/10">
          <button type="button" aria-label="Close project" title="Close project" onClick={onClose}
            className="group grid size-9 cursor-pointer place-items-center rounded-lg">
            <span className="grid size-4 place-items-center rounded-full bg-[#ff6058] text-[14px] leading-none font-bold text-[#6a1410]">
              <span className="sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">×</span>
            </span>
          </button>
          <span className="text-sm font-medium text-white/70">Project {index + 1} of {projects.length}</span>
          <div className="flex justify-end">
            {[-1, 1].map(offset => (
              <button key={offset} type="button" onClick={() => step(offset)}
                aria-label={offset === -1 ? "Previous project" : "Next project"}
                className="grid size-9 cursor-pointer place-items-center rounded-lg hover:bg-white/10">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d={offset === -1 ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </div>
        </header>

        <article key={project.id} tabIndex={0} className="overflow-y-auto overscroll-contain p-5 sm:p-8">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5 text-3xl">{project.icon}</span>
            <div>
              <h2 id="project-title" aria-live="polite" className="text-xl sm:text-2xl font-semibold tracking-tight">{project.name}</h2>
              <p className="mt-1 text-sm text-white/60">{project.context}</p>
            </div>
          </div>
          <p className="mt-5 text-[15px] leading-relaxed text-white/85">{project.description}</p>
          <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
            {project.techs.map(tech => (
              <li key={tech} className="rounded-md bg-sky-400/10 px-2.5 py-1 text-xs font-medium text-sky-200">{tech}</li>
            ))}
          </ul>
          <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
            {project.highlights.map(({ title, text }) => (
              <section key={title}>
                <h3 className="text-[15px] font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{text}</p>
              </section>
            ))}
          </div>
          <section className="mt-5 rounded-xl bg-white/5 p-4">
            <h3 className="text-sm font-semibold">My contribution</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/75">{project.contribution}</p>
          </section>
        </article>

        <footer className="flex flex-wrap justify-end gap-3 border-t border-white/10 bg-[#242426] p-4 text-sm font-medium">
          <a href={project.github} target="_blank" rel="noreferrer"
            className={`rounded-lg px-4 py-2.5 hover:brightness-110 ${project.live ? "bg-white/10" : "bg-[#066bce]"}`}>
            {project.privateRepo ? "GitHub (private)" : "View on GitHub"} ↗
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="rounded-lg bg-[#066bce] px-4 py-2.5 hover:brightness-110">
              Visit site ↗
            </a>
          )}
        </footer>
      </div>
    </dialog>
  );
}
