"use client";

import { useState } from "react";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

type ProjectCategory =
  | "ALL"
  | "FRONTEND"
  | "FULL STACK"
  | "MOBILE"
  | "BACKEND & API"
  | "BOTS & AUTOMATION";

interface ProjectItem {
  title: string;
  description: string;
  highlight: string;
  category: Exclude<ProjectCategory, "ALL">;
  status: string;
  isLive?: boolean;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

const projects: ProjectItem[] = [
  {
    title: "Aurenza UI",
    description:
      "Modular React and Next.js component library and design system built with accessible primitives and consistent utility tokens.",
    highlight: "Reusable UI primitives with keyboard-accessible patterns and Storybook docs.",
    category: "FRONTEND",
    status: "LIVE",
    isLive: true,
    stack: ["React", "TypeScript", "Tailwind CSS", "Storybook"],
    liveUrl: "https://aurenza-ui.vercel.app",
    repoUrl: "https://github.com/MrAbhi2k3/Aurenza-UI",
  },
  {
    title: "MusicSync",
    description:
      "Cross-platform synchronized music streaming app enabling shared listening rooms with real-time playback state.",
    highlight: "WebSocket room synchronization paired with a Python REST backend.",
    category: "MOBILE",
    status: "LIVE",
    isLive: true,
    stack: ["Flutter", "Dart", "Python REST API", "WebSockets"],
    liveUrl: "https://musicsync.vercel.app",
    repoUrl: "https://github.com/MrAbhi2k3/MusicSync",
  },
  {
    title: "MovieSync",
    description:
      "Synchronized group watch-party web application allowing users to stream media and chat together in real time.",
    highlight: "Low-latency playback state and room chat powered by Socket.io.",
    category: "FULL STACK",
    status: "OPEN SOURCE",
    stack: ["React", "Node.js", "Socket.io"],
    repoUrl: "https://github.com/MrAbhi2k3/MovieSync",
  },
  {
    title: "SaavnAPI",
    description:
      "RESTful API wrapper for JioSaavn to search tracks, extract structured metadata, and serve album and playlist streams.",
    highlight: "FastAPI endpoints backed by Redis caching for repeated metadata queries.",
    category: "BACKEND & API",
    status: "OPEN SOURCE",
    stack: ["FastAPI", "Python", "Redis"],
    repoUrl: "https://github.com/MrAbhi2k3/SaavnAPI",
  },
  {
    title: "Recipe Sharing Community",
    description:
      "Full-stack MERN web platform where users publish, search, review, and bookmark community recipes.",
    highlight: "RESTful CRUD architecture with MongoDB persistence and user collections.",
    category: "FULL STACK",
    status: "OPEN SOURCE",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    repoUrl: "https://github.com/MrAbhi2k3/RecipeSharingCommunity",
  },
  {
    title: "Telegram Filestore Bot",
    description:
      "Asynchronous Telegram bot with MongoDB indexing for archiving media files and generating shareable retrieval links.",
    highlight: "Event-driven Pyrogram handlers with persistent file ID mapping.",
    category: "BOTS & AUTOMATION",
    status: "OPEN SOURCE",
    stack: ["Pyrogram", "Python", "MongoDB"],
    repoUrl: "https://github.com/MrAbhi2k3/TG-FileStore",
  },
  {
    title: "DeepSeek Clone",
    description:
      "Responsive AI chat interface supporting streaming model responses, prompt history, and session management.",
    highlight: "Streaming UI built with Next.js App Router and the Vercel AI SDK.",
    category: "FRONTEND",
    status: "OPEN SOURCE",
    stack: ["Next.js", "Tailwind CSS", "AI SDK"],
    repoUrl: "https://github.com/MrAbhi2k3/DeepSeek-Clone",
  },
  {
    title: "Terabox Extractor",
    description:
      "Automated URL parsing utility and FastAPI service to extract direct media download endpoints from Terabox links.",
    highlight: "Structured scraping pipeline wrapped in a clean JSON API.",
    category: "BOTS & AUTOMATION",
    status: "OPEN SOURCE",
    stack: ["Python", "Web Scraping", "FastAPI"],
    repoUrl: "https://github.com/MrAbhi2k3/TeraboxLinkExtractor",
  },
];

const categories: ProjectCategory[] = [
  "ALL",
  "FRONTEND",
  "FULL STACK",
  "MOBILE",
  "BACKEND & API",
  "BOTS & AUTOMATION",
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("ALL");

  const filteredProjects =
    activeCategory === "ALL"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="mx-auto mt-8 sm:mt-12 mb-10 sm:mb-12 w-full" id="projects">
      <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 border-b-3 sm:border-b-4 border-foreground pb-2 sm:pb-3">
        <div>
          <span className="inline-block border-2 border-foreground bg-primary px-2 py-0.5 text-2xs sm:text-xs font-black uppercase text-primary-foreground shadow-brutal-sm">
            PORTFOLIO
          </span>
          <h2 className="text-lg sm:text-2xl md:text-3xl font-black uppercase mt-1">
            SELECTED PROJECTS
          </h2>
        </div>
        <span className="text-2xs sm:text-xs md:text-sm font-black uppercase opacity-70">
          [{filteredProjects.length} OF {projects.length} SHOWN]
        </span>
      </div>

      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-6 flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat)}
              className={`border-2 border-foreground px-3 py-1.5 text-2xs sm:text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-brutal-sm"
                  : "bg-card text-foreground hover:bg-muted"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col justify-between border-3 sm:border-4 border-foreground bg-card p-4 sm:p-5 shadow-brutal transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`border-2 border-foreground px-2 py-0.5 text-2xs font-black uppercase shadow-brutal-sm ${
                      project.isLive
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    {project.status}
                  </span>
                  <span className="border border-foreground bg-background px-2 py-0.5 text-2xs font-mono font-bold uppercase text-muted-foreground">
                    {project.category}
                  </span>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-foreground break-words">
                {project.title}
              </h3>

              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-muted-foreground leading-relaxed break-words">
                {project.description}
              </p>

              <p className="mt-2 text-2xs sm:text-xs font-bold text-foreground/90 border-l-3 border-primary pl-2.5">
                {project.highlight}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-foreground bg-muted px-2 py-0.5 text-2xs font-mono font-bold uppercase text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t-2 border-foreground/20 flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn bg-primary text-primary-foreground px-3.5 py-2 text-2xs sm:text-xs font-black uppercase tracking-wider gap-1.5"
                >
                  <span>LIVE DEMO</span>
                  <FaExternalLinkAlt className="h-3 w-3 shrink-0" />
                </Link>
              )}

              {project.repoUrl && (
                <Link
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn bg-foreground text-background px-3.5 py-2 text-2xs sm:text-xs font-black uppercase tracking-wider gap-1.5 hover:bg-primary hover:text-primary-foreground"
                >
                  <FaGithub className="h-3.5 w-3.5 shrink-0" />
                  <span>SOURCE CODE</span>
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 sm:mt-8 flex justify-center">
        <Link
          href="https://github.com/MrAbhi2k3"
          target="_blank"
          rel="noopener noreferrer"
          className="brutal-btn w-full sm:w-auto bg-primary text-primary-foreground px-5 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-sm font-black uppercase tracking-wider gap-2.5 text-center"
        >
          <FaGithub className="h-4 w-4 shrink-0" />
          <span>MORE REPOSITORIES ON GITHUB</span>
        </Link>
      </div>
    </section>
  );
};

export default Projects;
