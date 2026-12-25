import { profile } from "@/data/portfolio";
import { FadeIn } from "@/components/ui/AnimationPrimitives";

export function About() {
  const bioParagraphs = profile.bio.split("\n\n");

  return (
    <section id="about" className="section-padding border-b border-t bg-muted/20">
      <div className="container-max">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FadeIn delay={0.1}>
              <h2 className="h-display mb-6 text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
                Dari ruang kelas ke kode
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {bioParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-5">
            <FadeIn delay={0.25} direction="left">
              <div className="flex flex-col border-t">
                {profile.conceptualFramework.map((item) => (
                  <div key={item.domain} className="flex flex-col gap-1 border-b py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                      <span className="font-bold text-foreground">{item.domain}</span>
                      <span className="text-xs font-semibold text-accent-text">{item.role}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
