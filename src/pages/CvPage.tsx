import { Copy, Printer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  achievements,
  certifications,
  coreExpertise,
  experiences,
  profile,
  projects,
  publications,
  siteConfig,
  technicalSkills,
  timeline,
} from "@/data/portfolio";
import { formatCitation } from "@/lib/cite";

const CvPage = () => {
  const ppkd = timeline.find((item) => item.year === "2026" && item.type === "education");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success("Email disalin ke clipboard!", { description: profile.email });
    } catch {
      toast.error("Gagal menyalin email.");
    }
  };

  return (
    <article className="container-narrow flex flex-col gap-6 pb-20 pt-32 text-sm text-foreground print:max-w-none print:p-0">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">{profile.name}</h1>
            <p className="text-sm font-medium text-accent-text">{profile.role}</p>
          </div>
          <div className="no-print flex flex-wrap items-center gap-2">
            <Button size="sm" className="h-11" onClick={() => window.print()}>
              <Printer /> Cetak / simpan PDF
            </Button>
            <Button size="sm" variant="outline" className="h-11 hover:bg-muted hover:text-foreground" onClick={() => { void handleCopyEmail(); }}>
              <Copy /> Salin email
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <a href={`mailto:${profile.email}`} className="underline underline-offset-4 hover:text-foreground">
            {profile.email}
          </a>
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {profile.phone}
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            github.com/farrelfz
          </a>
          <a
            href={siteConfig.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {siteConfig.url.replace(/^https?:\/\//, "")}
          </a>
          <span>{profile.location}</span>
        </div>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="border-b pb-1 text-base font-bold">Pendidikan</h2>
        <div className="break-inside-avoid flex flex-col gap-0.5">
          <div className="flex flex-wrap justify-between gap-x-4">
            <span className="font-semibold">{profile.institution}</span>
            <span className="font-mono text-xs text-muted-foreground">{profile.educationPeriod}</span>
          </div>
          <p className="text-xs text-muted-foreground">{profile.department}</p>
        </div>
        {ppkd && (
          <div className="break-inside-avoid flex flex-col gap-0.5">
            <div className="flex flex-wrap justify-between gap-x-4">
              <span className="font-semibold">{ppkd.title}</span>
              <span className="font-mono text-xs text-muted-foreground">{ppkd.year}</span>
            </div>
            <p className="text-xs text-muted-foreground">{ppkd.description}</p>
          </div>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="border-b pb-1 text-base font-bold">Pengalaman</h2>
        {experiences.map((exp) => (
          <div key={exp.id} className="break-inside-avoid flex flex-col gap-1">
            <div className="flex flex-wrap justify-between gap-x-4">
              <span className="font-semibold">{exp.role}</span>
              <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
            </div>
            <p className="text-xs font-medium text-accent-text">{exp.organization}</p>
            <ul className="flex list-disc flex-col gap-0.5 pl-5 text-xs text-muted-foreground">
              {exp.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="border-b pb-1 text-base font-bold">Proyek</h2>
        {projects.map((project) => (
          <div key={project.id} className="break-inside-avoid flex flex-col gap-1">
            <div className="flex flex-wrap justify-between gap-x-4">
              <span className="font-semibold">
                {project.title} — {project.subtitle}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {project.year} · {project.status}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">{project.metrics.join(" · ")}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  {project.status === "Sudah tayang" ? "Situs" : "Demo"}: {project.demoUrl}
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Repo: {project.githubUrl}
                </a>
              )}
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="border-b pb-1 text-base font-bold">Publikasi</h2>
        {publications.map((pub) => (
          <p key={pub.id} className="break-inside-avoid break-words text-xs text-muted-foreground">
            {formatCitation(pub).apa.replace(/ https:\S+$/, "")}{" "}
            <a href={pub.url} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">
              {pub.doi ? `doi.org/${pub.doi}` : "Buka artikel"}
            </a>
          </p>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="border-b pb-1 text-base font-bold">Sertifikasi</h2>
        {certifications.map((cert) => (
          <div key={cert.id} className="break-inside-avoid flex flex-col gap-0.5">
            <div className="flex flex-wrap justify-between gap-x-4">
              <span>
                <span className="font-semibold">{cert.title}</span> — {cert.issuer}
              </span>
              <span className="font-mono text-xs text-muted-foreground">{cert.year}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              {cert.detail}
              {cert.validity ? ` · ${cert.validity}` : ""} ·{" "}
              <a href={cert.pdf} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">
                Lihat PDF
              </a>
            </p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="border-b pb-1 text-base font-bold">Penghargaan</h2>
        {achievements.map((ach) => (
          <div key={ach.id} className="break-inside-avoid flex flex-wrap justify-between gap-x-4">
            <span>
              <span className="font-semibold">{ach.title}</span> — {ach.organizer}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {ach.level} · {ach.year}
            </span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="border-b pb-1 text-base font-bold">Keahlian</h2>
        {Object.values(technicalSkills).map((group) => (
          <p key={group.title} className="break-inside-avoid text-xs">
            <span className="font-semibold text-foreground">{group.title}:</span>{" "}
            <span className="text-muted-foreground">{group.skills.join(", ")}</span>
          </p>
        ))}
        <p className="break-inside-avoid text-xs">
          <span className="font-semibold text-foreground">Keahlian inti:</span>{" "}
          <span className="text-muted-foreground">{coreExpertise.map((item) => item.title).join(", ")}</span>
        </p>
      </section>
    </article>
  );
};

export default CvPage;
