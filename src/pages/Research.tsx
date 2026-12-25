import { researchInterests, technicalSkills } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/AnimationPrimitives";
import { getIcon } from "@/lib/icons";
import { Atom, Cpu, GitBranch, Layers } from "lucide-react";
import { ResearchKnowledgeGraph } from "@/components/sections/ResearchKnowledgeGraph";
import { PageHeader } from "@/components/layout/PageHeader";

const ResearchPage = () => {
  return (
    <>
      <PageHeader
        title="Computational Research for Physics Education"
        lead="Membangun pendekatan terukur yang menggabungkan teori perubahan konseptual fisika dengan pemrosesan bahasa alami (NLP), rekayasa knowledge graph, dan sistem AI untuk mempercepat sintesis bukti riset pendidikan."
      />

        {/* Section 7: Three Core Research Pillars */}
        <section className="section-padding border-t bg-card/40">
          <div className="container-max">
            <FadeIn delay={0.1}>
              <h2 className="h-display text-3xl sm:text-4xl text-foreground mt-2 mb-10">
                Research Domains
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {researchInterests.map((pillar, i) => {
                const Icon = getIcon(pillar.icon);
                return (
                <FadeIn key={pillar.id} delay={i * 0.1}>
                  <div className="h-full p-8 rounded-2xl border bg-card shadow-sm flex flex-col justify-between hover:border-accent/40 transition-all duration-300">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="inline-flex items-center justify-center text-accent-text">
                          <Icon size={28} aria-hidden="true" />
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border bg-muted/60 text-foreground/70">
                          {pillar.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3 leading-snug">{pillar.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">{pillar.description}</p>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-foreground/80 mb-2 uppercase tracking-wider">Focus Areas</div>
                      <div className="flex flex-wrap gap-1.5">
                        {pillar.topics.map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded-md text-xs font-medium bg-muted text-foreground/70 border border-border/50">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 30: Conceptual Network */}
        <section className="section-padding border-t">
          <div className="container-max">
            <FadeIn delay={0.1}>
              <h2 className="h-display text-3xl sm:text-4xl text-foreground mt-2 mb-4">
                The Research & Systems Ecosystem
              </h2>
              <p className="text-sm text-muted-foreground max-w-2xl mb-12 leading-relaxed">
                Bagaimana integrasi antara ranah Pendidikan Fisika, Metode Komputasional, dan EdTech saling menopang dalam riset dan implementasi nyata.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="p-8 sm:p-10 rounded-2xl border bg-gradient-to-br from-card to-muted/30">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-center md:text-left">
                  <div className="p-5 rounded-2xl border bg-background/80 flex flex-col gap-2">
                    <div className="text-xs font-bold uppercase text-primary flex items-center gap-1.5">
                      <Atom size={14} /> Domain Foundation
                    </div>
                    <div className="font-extrabold text-foreground text-base">Physics Education</div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Menyediakan landasan teoritis: teori perubahan konseptual, taksonomi miskonsepsi fisika, dan desain inkuiri terbimbing.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl border bg-background/80 flex flex-col gap-2">
                    <div className="text-xs font-bold uppercase text-primary flex items-center gap-1.5">
                      <Cpu size={14} /> Analytical Engines
                    </div>
                    <div className="font-extrabold text-foreground text-base">AI & NLP Methods</div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Menyediakan kapabilitas analisis data skala besar: transformer IndoBERT, embedding semantik, dan graph modeling.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl border bg-background/80 flex flex-col gap-2">
                    <div className="text-xs font-bold uppercase text-primary flex items-center gap-1.5">
                      <Layers size={14} /> Learning Environment
                    </div>
                    <div className="font-extrabold text-foreground text-base">Educational Technology</div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Mengimplementasikan ruang belajar aktif: alur inkuiri 7-tahap, simulasi Canvas 2D/WebGL, dan alur kerja editorial ilmiah.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-muted/40 border text-xs text-foreground/75 flex flex-col gap-2">
                  <div className="font-bold text-foreground flex items-center gap-1.5">
                    <GitBranch size={14} className="text-accent-text" /> Pemetaan Proyek terhadap Arsitektur:
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <li><strong className="text-foreground">Conceptra:</strong> Knowledge Graph Miskonsepsi Fisika (17.755 artikel + OpenAlex audit)</li>
                    <li><strong className="text-foreground">PHYSION / PERC Engine:</strong> Asisten riset RAG dari korpus OpenAlex dengan DOI sumber</li>
                    <li><strong className="text-foreground">Kok Bisa? Analytics:</strong> Analisis wacana publik sains (202.429 komentar + IndoBERT)</li>
                    <li><strong className="text-foreground">FisikaSeru 3.0:</strong> Ekosistem belajar fisika interaktif berbasis perubahan konseptual</li>
                    <li><strong className="text-foreground">Risenologi JAMS:</strong> Otomasi komunikasi editorial jurnal berbasis human-in-control</li>
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Section 30B: Interactive Force-Directed Knowledge Graph */}
        <ResearchKnowledgeGraph />

        {/* Section 8: Technical Skills Matrix */}
        <section className="section-padding border-t bg-muted/10">
          <div className="container-max">
            <FadeIn delay={0.1}>
              <h2 className="h-display text-3xl sm:text-4xl text-foreground mt-2 mb-10">
                Methodology & Tech Stack
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(technicalSkills).map(([key, group]) => (
                <FadeIn key={key}>
                  <div className="p-6 rounded-2xl border bg-card h-full flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-base text-foreground mb-4">{group.title}</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-muted/80 text-foreground border border-border/60"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
    </>
  );
};

export default ResearchPage;
