import { ChevronRight } from "lucide-react";

import type { Project } from "@/lib/data";

/** Matches the length of the packet animations in tailwind.config.ts. */
const LOOP_SECONDS = 5;

/**
 * How a project works, as a directed graph with one packet moving through it.
 * Runs across on wide screens and down on phones. CSS only, so the global
 * reduced-motion rule leaves the graph in place and drops the packet.
 */
export function FlowDiagram({ steps }: { steps: Project["flow"] }) {
  const edges = steps.length - 1;

  return (
    <div>
      <h4 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        How it flows
      </h4>
      <ol className="sm:grid sm:auto-cols-fr sm:grid-flow-col">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="relative pb-6 pl-8 last:pb-0 sm:pb-0 sm:pl-0 sm:pr-4 sm:pt-8 sm:last:pr-0"
          >
            {index < edges ? (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-[5px] top-4 w-px bg-accent/30 sm:bottom-auto sm:left-3 sm:right-0 sm:top-[5px] sm:h-px sm:w-auto"
              >
                <ChevronRight className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-90 text-accent/60 sm:rotate-0" />
                <span
                  className="absolute -left-[2.5px] top-0 h-1.5 w-1.5 animate-packet-y rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent))] sm:-top-[2.5px] sm:left-0 sm:animate-packet-x"
                  style={{ animationDelay: `${(index * LOOP_SECONDS) / edges}s` }}
                />
              </span>
            ) : null}
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 h-[11px] w-[11px] rounded-full border border-accent bg-accent/20 sm:top-0"
            />
            <p className="text-sm font-semibold tracking-tight">{step.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
