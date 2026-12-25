import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { ArrowRight, ExternalLink, Github, Layers, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/portfolio";

/** Status → badge treatment. Categorical colour is intentional here (it encodes
 *  project lifecycle stage), so raw palette classes are used deliberately. */
const STATUS_STYLES: Record<string, string> = {
  "Dikembangkan aktif": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  "Sudah tayang": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  Purwarupa:
    "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
  Selesai: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  "Dalam pengembangan": "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
};

interface ProjectCardProps {
  project: Project;
}

/** Kartu proyek untuk halaman /projects. */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <m.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="h-full">
      <Card className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-xl sm:p-8">
        <CardHeader className="p-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <Badge variant="secondary" className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
              {project.category}
            </Badge>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
                  STATUS_STYLES[project.status] || "bg-muted text-muted-foreground",
                )}
              >
                {project.status}
              </span>
              <span className="text-xs font-bold text-muted-foreground">{project.year}</span>
            </div>
          </div>

          <CardTitle className="mb-1 text-xl font-bold leading-snug text-foreground sm:text-2xl">
            {project.title}
          </CardTitle>
          <CardDescription className="mb-3 text-xs font-semibold text-accent-text">
            {project.subtitle}
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          <p className="mb-5 text-xs leading-relaxed text-muted-foreground">{project.summary}</p>

          {project.metrics && project.metrics.length > 0 && (
            <div className="mb-6 rounded-2xl border border-border/50 bg-muted/50 p-3.5">
              <div className="mb-1.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-foreground">
                <Sparkles size={12} className="text-accent-text" aria-hidden="true" /> Bukti dan metrik
              </div>
              <ul className="grid grid-cols-1 gap-1 text-[11px] text-muted-foreground">
                {project.metrics.map((metric) => (
                  <li key={metric} className="flex items-center gap-1.5">
                    <span className="size-1 rounded-full bg-accent" />
                    {metric}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.note && (
            <div className="mb-6 rounded-xl border border-border/60 bg-muted/50 p-3 text-[11px] italic leading-relaxed text-foreground/75">
              * {project.note}
            </div>
          )}
        </CardContent>

        <CardFooter className="mt-auto flex flex-col items-stretch border-t border-border/60 p-0 pt-4">
          <div className="mb-5 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-[10px] font-medium">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to={`/projects/${project.id}`}
              className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-foreground transition-colors hover:text-accent-text"
            >
              <Layers size={13} aria-hidden="true" />
              Studi kasus
              <ArrowRight
                size={12}
                aria-hidden="true"
                className="transition-transform group-hover/link:translate-x-0.5"
              />
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              {project.demoUrl && (
                <Button asChild size="sm" className="h-11 rounded-xl">
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink />
                    {project.status === "Sudah tayang" ? "Buka situs" : "Buka demo"}
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="h-11 rounded-xl bg-background hover:bg-muted hover:text-foreground"
                >
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} di GitHub`}
                  >
                    <Github />
                    Repositori
                  </a>
                </Button>
              )}
            </div>
          </div>
        </CardFooter>
      </Card>
    </m.div>
  );
}
