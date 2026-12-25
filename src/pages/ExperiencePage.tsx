import { experiences, achievements, certifications } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/AnimationPrimitives";
import { getIcon } from "@/lib/icons";
import { CheckCircle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/PageHeader";

const ExperiencePage = () => {
  return (
    <>
      <PageHeader
        title="Pengalaman dan penghargaan"
        lead="Peran nyata dalam memfasilitasi riset siswa (KIR/OPSI), pengajaran fisika terintegrasi STEM di sekolah menengah, dan kepemimpinan komunikasi ilmiah mahasiswa."
      />

        {/* Section 4: Professional Experience */}
        <section className="section-padding border-t">
          <div className="container-max">
            <div className="mb-10">
              <h2 className="h-display text-3xl sm:text-4xl text-foreground mt-2">
                Peran profesional dan akademik
              </h2>
            </div>

            <div className="flex flex-col gap-8 mb-20">
              {experiences.map((exp, idx) => {
                const Icon = getIcon(exp.icon);
                return (
                <FadeIn key={exp.id} delay={idx * 0.1}>
                  <div className="p-8 sm:p-10 rounded-2xl border bg-card shadow-sm flex flex-col gap-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-5">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex size-10 flex-shrink-0 items-center justify-center rounded-xl bg-muted text-accent-text">
                            <Icon size={20} aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="text-2xl font-bold text-foreground leading-tight">{exp.role}</h3>
                            <div className="text-sm font-semibold text-accent-text mt-0.5">
                              {exp.organization}
                            </div>
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-bold px-3 py-1.5 rounded-full border bg-muted/70 text-foreground self-start sm:self-center">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>

                    <div>
                      <div className="text-xs font-bold text-foreground uppercase tracking-wider mb-2.5">
                        Tanggung jawab dan hasil
                      </div>
                      <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                        {exp.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 p-3 rounded-xl bg-muted/40 text-xs text-foreground/75">
                            <CheckCircle size={14} className="text-primary flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/50">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="badge-tag text-[10px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeIn>
                );
              })}
            </div>

            {/* Section 6: Penghargaan */}
            <div>
              <div className="mb-8">
                <h2 className="h-display text-3xl sm:text-4xl text-foreground mt-2">
                  Penghargaan
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Pengakuan dan pendanaan kompetisi ilmiah tingkat internasional, nasional, maupun universitas.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {achievements.map((ach) => {
                  const Icon = getIcon(ach.icon);
                  return (
                  <div key={ach.id} className="p-6 rounded-2xl border bg-card flex items-start gap-4">
                    <span className="inline-flex size-10 flex-shrink-0 items-center justify-center rounded-xl bg-muted text-accent-text">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-muted text-foreground/70 border">
                          {ach.level}
                        </span>
                        <span className="text-xs font-bold text-muted-foreground">{ach.year}</span>
                      </div>
                      <h4 className="font-bold text-base text-foreground leading-snug">{ach.title}</h4>
                      <p className="text-xs text-muted-foreground">{ach.organizer}</p>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>

            {/* Section 7: Sertifikasi */}
            <div id="sertifikasi" className="mt-20 scroll-mt-28">
              <div className="mb-8">
                <h2 className="h-display text-3xl sm:text-4xl text-foreground mt-2">
                  Sertifikasi
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Sertifikat kompetensi nasional dan pelatihan vokasi bidang sains data.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {certifications.map((cert) => (
                  <div key={cert.id} className="rounded-2xl border bg-card overflow-hidden flex flex-col">
                    <a
                      href={cert.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-muted/40 p-4"
                      aria-label={`Buka ${cert.title} (PDF)`}
                    >
                      <img
                        src={cert.preview}
                        alt={`Pratinjau ${cert.title}`}
                        loading="lazy"
                        decoding="async"
                        className="mx-auto h-64 w-auto max-w-full rounded-md object-contain shadow-sm"
                      />
                    </a>
                    <div className="p-6 flex flex-col gap-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-muted-foreground">{cert.date}</span>
                        {cert.validity && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-muted text-foreground/70 border">
                            {cert.validity}
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-base text-foreground leading-snug">{cert.title}</h3>
                      <p className="text-xs font-semibold text-accent-text">{cert.issuer}</p>
                      <p className="text-xs text-muted-foreground">{cert.detail}</p>
                      <div className="mt-auto pt-3">
                        <Button asChild size="sm" variant="outline">
                          <a href={cert.pdf} target="_blank" rel="noopener noreferrer">
                            <FileText /> Lihat sertifikat (PDF)
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
    </>
  );
};

export default ExperiencePage;
