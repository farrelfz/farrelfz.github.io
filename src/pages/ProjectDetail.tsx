import { useParams, Link, Navigate } from "react-router-dom";
import { projects } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/AnimationPrimitives";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Layers, Sparkles, Target } from "lucide-react";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  if (!project) return <Navigate to="/projects" replace />;

  const currentIdx = projects.findIndex((p) => p.id === id);
  const prev = projects[currentIdx - 1];
  const next = projects[currentIdx + 1];

  return (
    <>
        {/* Hero */}
        <section className="relative pt-32 pb-16 overflow-hidden bg-hero-light border-b">
          <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
          <div className="container-narrow relative z-10">
            <FadeIn>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors mb-6 group"
              >
                <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-0.5" />
                Kembali ke semua proyek
              </Link>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-muted border text-foreground/70">
                  {project.category}
                </span>
                <span className="text-xs font-bold text-muted-foreground">{project.year}</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-primary/10 text-primary border-primary/20">
                  {project.status}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <h1 className="h-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-3 leading-tight">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-accent-text font-medium mb-4">
                {project.subtitle}
              </p>
              <div className="text-xs text-muted-foreground">
                <strong className="text-foreground">Bidang:</strong> {project.domain}
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="flex flex-wrap gap-3 mt-6">
                {project.demoUrl && (
                  <Button asChild size="sm" className="rounded-xl">
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink /> {project.status === "Sudah tayang" ? "Buka situs" : "Buka demo langsung"}
                    </a>
                  </Button>
                )}
                {project.githubUrl && (
                  <Button asChild size="sm" variant="outline" className="rounded-xl bg-card hover:bg-muted hover:text-foreground">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github /> Repositori GitHub
                    </a>
                  </Button>
                )}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Section 13: Recommended Case Study Structure */}
        <section className="py-16">
          <div className="container-narrow">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main content */}
              <div className="lg:col-span-2 flex flex-col gap-10">
                {project.preview && (
                  <img
                    src={project.preview}
                    alt={`Tampilan ${project.title}`}
                    width={1200}
                    height={750}
                    className="w-full rounded-2xl border"
                  />
                )}
                {/* 01 Overview */}
                <FadeIn>
                  <div>
                    <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                      <span className="size-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-mono">01</span>
                      Gambaran
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </FadeIn>

                {project.parts && (
                  <FadeIn>
                    <h2 className="mb-3 text-lg font-bold text-foreground">Yang bisa dibuka</h2>
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {project.parts.map((part) => (
                        <li key={part.url}>
                          <a
                            href={part.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-full flex-col gap-1.5 rounded-2xl border bg-card p-5 transition-colors hover:border-accent/40"
                          >
                            <span className="flex items-center justify-between gap-2 text-sm font-bold text-foreground">
                              {part.title}
                              <ExternalLink size={14} aria-hidden="true" />
                            </span>
                            <span className="text-xs leading-relaxed text-muted-foreground">{part.description}</span>
                            <span className="mt-auto pt-1 font-mono text-xs text-accent-text">{part.url.replace("https://", "")}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </FadeIn>
                )}

                {/* 02 Problem */}
                <FadeIn delay={0.1}>
                  <div className="p-6 rounded-2xl border bg-card">
                    <h2 className="text-base font-bold text-foreground mb-2 flex items-center gap-2">
                      <Target size={16} className="text-destructive" />
                      02 Masalah
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                </FadeIn>

                {/* 03 System Design & Approach */}
                <FadeIn delay={0.15}>
                  <div className="p-6 rounded-2xl border bg-card">
                    <h2 className="text-base font-bold text-foreground mb-2 flex items-center gap-2">
                      <Layers size={16} className="text-primary" />
                      03 Rancangan dan pendekatan
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.approach}
                    </p>
                  </div>
                </FadeIn>

                {/* 04 Evidence & Key Metrics */}
                {project.metrics && project.metrics.length > 0 && (
                  <FadeIn delay={0.2}>
                    <div>
                      <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                        <span className="size-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-mono">04</span>
                        Bukti dan metrik
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.metrics.map((metric, i) => (
                          <div key={i} className="flex items-start gap-3 p-4 rounded-xl border bg-card">
                            <Sparkles size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
                            <span className="text-xs text-foreground font-semibold">{metric}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                )}

                {/* Disclaimer / Notes */}
                {"note" in project && project.note && (
                  <FadeIn delay={0.25}>
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
                      <strong>Catatan:</strong> {project.note}
                    </div>
                  </FadeIn>
                )}
              </div>

              {/* Sidebar */}
              <div className="flex flex-col gap-6">
                <FadeIn direction="left">
                  <div className="p-6 rounded-2xl border bg-card shadow-sm flex flex-col gap-4">
                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest pb-3 border-b border-border">
                      Ringkasan proyek
                    </h3>

                    <div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Status</div>
                      <div className="text-xs font-bold text-foreground">{project.status}</div>
                    </div>

                    <div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Tahun</div>
                      <div className="text-xs font-bold text-foreground">{project.year}</div>
                    </div>

                    <div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Bidang</div>
                      <div className="text-xs font-semibold text-foreground leading-tight">{project.domain}</div>
                    </div>

                    <div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2">Teknologi</div>
                      <div className="flex flex-wrap gap-1">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-muted text-foreground/70 border border-border/50">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {project.githubUrl && (
                      <div className="pt-3 border-t border-border">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border bg-muted/50 hover:bg-muted text-xs font-bold text-foreground transition-colors"
                        >
                          <Github size={13} />
                          Repositori GitHub
                        </a>
                      </div>
                    )}
                  </div>
                </FadeIn>
              </div>
            </div>

            {/* Pagination between projects */}
            <div className="mt-16 pt-8 border-t flex items-center justify-between gap-4">
              {prev ? (
                <Link
                  to={`/projects/${prev.id}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft size={13} /> Sebelumnya: {prev.title}
                </Link>
              ) : <div />}

              {next ? (
                <Link
                  to={`/projects/${next.id}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors"
                >
                  Berikutnya: {next.title} <ArrowRight size={13} />
                </Link>
              ) : <div />}
            </div>
          </div>
        </section>
    </>
  );
};

export default ProjectDetail;
