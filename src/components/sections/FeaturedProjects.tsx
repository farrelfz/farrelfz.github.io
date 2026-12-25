import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/portfolio";

export function FeaturedProjects() {
  const showcased = projects.filter((p) => p.preview);
  const others = projects.filter((p) => !p.preview);

  return (
    <section id="projects" className="section-padding border-t bg-muted/20">
      <div className="container-max">
        <div className="mb-12 flex flex-col gap-3">
          <h2 className="h-display text-3xl text-foreground sm:text-4xl lg:text-5xl">Karya yang bisa dibuka</h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Dua yang pertama berjalan langsung di browsermu. Sisanya terbuka di GitHub.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {showcased.map((p, index) => (
            <article
              key={p.id}
              className={index === 0 ? "group flex flex-col gap-4 lg:col-span-7" : "group flex flex-col gap-4 lg:col-span-5"}
            >
              <a
                href={p.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-2xl border"
              >
                <img
                  src={p.preview}
                  alt={`Tampilan ${p.title}`}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>
              <h3 className="text-2xl font-bold text-foreground">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
              {p.figure && (
                <p className="font-mono text-sm text-foreground">
                  <strong className="font-bold">{p.figure.value}</strong>{" "}
                  <span className="text-muted-foreground">{p.figure.label}</span>
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2">
                {p.demoUrl && (
                  <Button asChild size="sm">
                    <a href={p.demoUrl} target="_blank" rel="noopener noreferrer">
                      Buka demo <ExternalLink />
                    </a>
                  </Button>
                )}
                <Button asChild size="sm" variant="ghost" className="hover:bg-muted hover:text-foreground">
                  <Link to={`/projects/${p.id}`}>
                    Studi kasus <ArrowRight />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <ul className="mt-14 border-t">
          {others.map((p) => (
            <li key={p.id} className="border-b">
              <Link
                to={`/projects/${p.id}`}
                className="group grid grid-cols-1 gap-x-8 gap-y-1 py-6 transition-colors hover:bg-muted/40 sm:grid-cols-12 sm:items-baseline sm:px-4"
              >
                <span className="text-xl font-bold text-foreground sm:col-span-4">{p.title}</span>
                <span className="line-clamp-2 text-sm text-muted-foreground sm:col-span-6">{p.summary}</span>
                <span className="flex items-center gap-2 font-mono text-sm tabular-nums text-muted-foreground sm:col-span-2 sm:justify-end">
                  {p.year}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Button asChild variant="outline" className="hover:bg-muted hover:text-foreground">
            <Link to="/projects">
              Semua proyek <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
