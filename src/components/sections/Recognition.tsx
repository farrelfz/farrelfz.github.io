import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/AnimationPrimitives";

/**
 * Recognition — daftar penghargaan, pendanaan, dan program terpilih.
 */
export function Recognition() {
  return (
    <section id="recognition" className="section-padding border-t bg-muted/20">
      <div className="container-max">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <FadeIn delay={0.1}>
              <h2 className="h-display text-3xl text-foreground sm:text-4xl">Awards &amp; Recognition</h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Kompetisi ilmiah nasional dan internasional, pendanaan program mahasiswa, dan program terpilih yang mendanai dan
                mengakui kerja penelitian serta pengembangan produk pendidikan ini.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} direction="left">
            <Link
              to="/experience"
              className="group inline-flex items-center gap-2 whitespace-nowrap text-sm font-bold uppercase tracking-wider text-accent-text hover:underline"
            >
              Full Experience &amp; Awards
              <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeIn>
        </div>

        <ul className="border-t">
          {achievements.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-1 gap-x-8 gap-y-1 border-b py-5 sm:grid-cols-12 sm:items-baseline"
            >
              <span className="font-mono text-sm tabular-nums text-muted-foreground sm:col-span-2">{item.year}</span>
              <span className="text-base font-bold leading-snug text-foreground sm:col-span-6">{item.title}</span>
              <span className="text-sm text-muted-foreground sm:col-span-4 sm:text-right">{item.organizer}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
