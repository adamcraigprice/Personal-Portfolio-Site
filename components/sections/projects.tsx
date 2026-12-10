import { ArrowUpRight, Sparkles, Trophy } from "lucide-react";

import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";

const linkIcons = {
  GitHub: GithubIcon,
  DevPost: Trophy,
  Showcase: Sparkles,
} as const;

export function Projects() {
  return (
    <Section id="projects" heading="Projects" eyebrow="04 — Things I built">
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal
            as="li"
            key={project.name}
            delay={index * 0.08}
            className={cn(project.featured && "md:col-span-2")}
          >
            <Card
              interactive
              className={cn(
                "flex h-full flex-col p-6 md:p-7",
                project.featured && "border-accent/40 md:p-10",
              )}
            >
              {project.featured ? (
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  Featured project
                </p>
              ) : null}

              <div
                className={cn(
                  "flex items-baseline justify-between gap-4",
                  project.featured && "flex-col gap-2",
                )}
              >
                <h3
                  className={cn(
                    "text-lg font-semibold tracking-tight",
                    project.featured && "text-2xl md:text-3xl",
                  )}
                >
                  {project.name}
                </h3>
                <p
                  className={cn(
                    "font-mono text-xs text-muted-foreground",
                    project.featured && "text-sm",
                  )}
                >
                  {project.blurb}
                </p>
              </div>

              <p
                className={cn(
                  "mt-4 text-sm leading-relaxed text-muted-foreground",
                  project.featured && "max-w-3xl text-base",
                )}
              >
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="accent">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-4 pt-1">
                {project.links.map((link) => {
                  const Icon = linkIcons[link.label];
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-md font-mono text-xs
                                 text-muted-foreground transition-colors hover:text-accent
                                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
                                 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {link.label}
                      <ArrowUpRight
                        className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only">
                        {" "}
                        — {project.name} on {link.label} (opens in a new tab)
                      </span>
                    </a>
                  );
                })}
              </div>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
