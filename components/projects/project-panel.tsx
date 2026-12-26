import { ArrowUpRight, Sparkles, Trophy } from "lucide-react";

import type { Project } from "@/lib/data";
import { FlowDiagram } from "@/components/projects/flow-diagram";
import { PoseStage } from "@/components/projects/pose-stage";
import { ScreenStage } from "@/components/projects/screen-stage";
import { GithubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const linkStyles = {
  GitHub: { Icon: GithubIcon, text: "View on GitHub" },
  DevPost: { Icon: Trophy, text: "View on DevPost" },
  Showcase: { Icon: Sparkles, text: "Open the showcase" },
} as const;

/**
 * One project: its stage, the summary beside it, then the engineering and how
 * it flows underneath.
 * `animate-fade-up` replays each time the panel goes from hidden to shown.
 */
export function ProjectPanel({ project }: { project: Project }) {
  return (
    <Card className="animate-fade-up overflow-hidden">
      <div className="grid lg:grid-cols-[1.35fr_1fr]">
        <div className="min-w-0 border-b border-border/60 bg-muted/20 p-4 sm:p-6 lg:border-b-0 lg:border-r">
          {project.stage.kind === "pose" ? (
            <PoseStage note={project.stage.note} />
          ) : (
            <ScreenStage
              kind={project.stage.kind}
              name={project.name}
              note={project.stage.note}
              screens={project.stage.screens}
            />
          )}
        </div>

        <div className="flex min-w-0 flex-col justify-center p-6 md:p-8">
          {project.featured ? (
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Featured project
            </p>
          ) : null}
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {project.name}
          </h3>
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            {project.blurb}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-border/60 py-5">
            {project.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-xs leading-snug text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="text-xl font-semibold tracking-tight text-accent md:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="accent">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link, index) => {
              const { Icon, text } = linkStyles[link.label];
              return (
                <Button
                  key={link.href}
                  asChild
                  variant={index === 0 ? "default" : "outline"}
                >
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {text}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">
                      {" "}
                      for {project.name} (opens in a new tab)
                    </span>
                  </a>
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-border/60 p-6 md:p-8">
        <h4 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Under the hood
        </h4>
        <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
          {project.highlights.map((highlight) => (
            <li key={highlight.title}>
              <p className="text-2xl font-semibold tracking-tight text-accent md:text-3xl">
                {highlight.metric}
              </p>
              <p className="mt-1 text-sm font-semibold tracking-tight">
                {highlight.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {highlight.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-border/60 p-6 md:p-8">
        <FlowDiagram steps={project.flow} />
      </div>
    </Card>
  );
}
