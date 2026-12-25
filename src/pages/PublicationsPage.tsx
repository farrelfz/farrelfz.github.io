import { useState } from "react";
import { Link } from "react-router-dom";
import { projects, publications } from "@/data/portfolio";
import { StaggerContainer, StaggerItem } from "@/components/ui/AnimationPrimitives";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ExternalLink, Github, Layers, Quote } from "lucide-react";
import { CiteModal } from "@/components/ui/CiteModal";
import type { CitationItem } from "@/lib/cite";
import { PageHeader } from "@/components/layout/PageHeader";

const PublicationsPage = () => {
  const [selectedCitation, setSelectedCitation] = useState<CitationItem | null>(null);

  return (
    <>
      <PageHeader
        title="Publikasi dan karya"
        lead="Artikel terbit, sistem riset komputasional, pipeline analisis wacana sains, dan repositori pengetahuan pendidikan fisika."
      />

        <section className="section-padding">
          <div className="container-max">
            <h2 className="h-display mb-6 text-3xl text-foreground">Publikasi ilmiah</h2>
            <ul className="mb-16 border-t">
              {publications.map((pub) => (
                <li key={pub.id} className="flex flex-col gap-3 border-b py-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{pub.type}</Badge>
                    <span className="font-mono text-sm tabular-nums text-muted-foreground">{pub.year}</span>
                  </div>
                  <h3 className="max-w-4xl text-lg font-bold leading-snug text-foreground sm:text-xl">{pub.title}</h3>
                  <p className="text-sm text-muted-foreground">{pub.authors.join(", ")}</p>
                  <p className="text-sm text-muted-foreground">
                    <em>{pub.article.container}</em>, vol. {pub.article.volume}
                    {pub.article.issue && `, no. ${pub.article.issue}`}, hlm. {pub.article.pages.replace("-", "–")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button asChild variant="outline" className="h-11 rounded-xl hover:bg-muted hover:text-foreground">
                      <a href={pub.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink /> Baca artikel
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => setSelectedCitation(pub)}
                      className="h-11 rounded-xl hover:bg-muted hover:text-foreground"
                    >
                      <Quote /> Sitasi
                    </Button>
                  </div>
                </li>
              ))}
            </ul>

            <h2 className="h-display text-3xl text-foreground">Karya komputasional</h2>
            <p className="mb-6 mt-2 text-sm text-muted-foreground">
              Tiap karya bisa diperiksa lewat situs atau repositorinya.
            </p>

            <StaggerContainer className="flex flex-col gap-6">
              {projects.map((item) => (
                <StaggerItem key={item.id}>
                  <Card className="p-7 rounded-2xl hover:shadow-lg transition-all duration-300">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-[10px] uppercase">
                          {item.category}
                        </Badge>
                        <Badge variant="outline">{item.year}</Badge>
                      </div>
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 font-semibold">
                        {item.status}
                      </Badge>
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-1 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-accent-text mb-3">
                      {item.subtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                      {item.summary}
                    </p>

                    {item.metrics && (
                      <div className="p-3 rounded-xl bg-muted/40 border text-xs text-foreground/75 mb-4">
                        <strong className="text-foreground">Bukti & Metrik Terverifikasi:</strong>
                        <ul className="mt-1 flex flex-col gap-0.5">
                          {item.metrics.map((m) => (
                            <li key={m}>• {m}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span key={tag} className="badge-tag text-[10px]">{tag}</span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <Link
                          to={`/projects/${item.id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground hover:text-accent-text"
                        >
                          <Layers size={13} /> Arsitektur Sistem
                        </Link>
                        {item.githubUrl && (
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border bg-background hover:bg-muted text-xs font-semibold text-foreground transition-all"
                          >
                            <Github size={13} /> Repositori
                          </a>
                        )}

                        <Button
                          variant="ghost"
                          onClick={() =>
                            setSelectedCitation({
                              id: item.id,
                              title: item.title,
                              authors: ["Muhamad Farrel Dava Fauzan"],
                              year: item.year,
                              type: "Software / Research Platform",
                              publisher: "Universitas Negeri Jakarta",
                              url: item.githubUrl || item.demoUrl || "https://github.com/farrelfz",
                            })
                          }
                          className="h-auto rounded-xl border bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/20 hover:text-primary shadow-sm"
                          title="Buat sitasi akademik (BibTeX / APA / IEEE)"
                        >
                          <Quote />
                          Sitasi
                        </Button>
                      </div>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Academic Citation Modal */}
        <CiteModal
          open={!!selectedCitation}
          onOpenChange={(open) => !open && setSelectedCitation(null)}
          citation={selectedCitation}
        />
    </>
  );
};

export default PublicationsPage;
