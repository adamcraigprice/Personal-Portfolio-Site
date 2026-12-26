"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { projects } from "@/lib/data";
import { ProjectPanel } from "@/components/projects/project-panel";

const tabId = (id: string) => `project-tab-${id}`;
const panelId = (id: string) => `project-panel-${id}`;

/**
 * Project selector and panels.
 *
 * The selector is drawn as a small directed graph, one node per project, so it
 * reads as part of the page background. Underneath it is a plain ARIA tab set:
 * one tab stop, with arrow keys, Home and End to move.
 *
 * Every panel stays in the markup and the closed ones are `hidden`, so the copy
 * for all projects is in the server-rendered page. Their images are lazy and
 * their animations only run on screen, so a closed panel costs next to nothing.
 */
export function ProjectExplorer() {
  const [active, setActive] = React.useState(0);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const glide = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 320, damping: 32 };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = projects.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      {/* The graph: a node above each tab, joined left to right. */}
      <div aria-hidden="true" className="grid grid-cols-3 gap-2 md:gap-4">
        {projects.map((project, index) => (
          <div key={project.id} className="relative h-7">
            {index < projects.length - 1 ? (
              <span className="absolute left-1/2 top-2.5 h-px w-[calc(100%+0.5rem)] bg-accent/30 md:w-[calc(100%+1rem)]">
                <ChevronRight className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 text-accent/60" />
              </span>
            ) : null}
            <span
              className={cn(
                "absolute left-1/2 top-2.5 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-200",
                index === active
                  ? "border-accent bg-accent"
                  : "border-accent/50 bg-background",
              )}
            />
            {index === active ? (
              <span className="absolute left-1/2 top-2.5 -translate-x-1/2 -translate-y-1/2">
                <motion.span
                  layoutId="project-node"
                  transition={glide}
                  className="block h-5 w-5 rounded-full border border-accent/60 bg-accent/20 shadow-[0_0_18px_hsl(var(--accent)/0.6)]"
                />
              </span>
            ) : null}
          </div>
        ))}
      </div>

      <div
        role="tablist"
        aria-label="Choose a project"
        onKeyDown={onKeyDown}
        className="grid grid-cols-3 gap-2 md:gap-4"
      >
        {projects.map((project, index) => {
          const selected = index === active;
          return (
            <button
              key={project.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={tabId(project.id)}
              aria-selected={selected}
              aria-controls={panelId(project.id)}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                "card-surface relative flex flex-col px-2 py-3 text-center md:px-5 md:py-4 md:text-left",
                selected
                  ? "border-accent/50"
                  : "hover:border-accent/40 hover:bg-card/60",
              )}
            >
              {selected ? (
                <motion.span
                  aria-hidden="true"
                  layoutId="project-tab"
                  transition={glide}
                  className="absolute inset-0 rounded-xl bg-accent/10"
                />
              ) : null}
              <span className="relative block w-full">
                <span className="hidden items-baseline justify-between font-mono text-xs text-muted-foreground md:flex">
                  <span aria-hidden="true">{`0${index + 1}`}</span>
                  {project.featured ? (
                    <span className="text-accent">Featured</span>
                  ) : null}
                </span>
                <span
                  className={cn(
                    "block text-sm font-semibold tracking-tight transition-colors md:mt-1 md:text-lg",
                    selected && "text-accent",
                  )}
                >
                  {project.name}
                </span>
                <span className="mt-1 hidden text-sm text-muted-foreground md:block">
                  {project.blurb}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {projects.map((project, index) => (
        <div
          key={project.id}
          role="tabpanel"
          id={panelId(project.id)}
          aria-labelledby={tabId(project.id)}
          hidden={index !== active}
          className="mt-3 md:mt-4"
        >
          <ProjectPanel project={project} />
        </div>
      ))}
    </div>
  );
}
