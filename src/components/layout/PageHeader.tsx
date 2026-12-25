import { FadeIn } from "@/components/ui/AnimationPrimitives";

interface PageHeaderProps {
  title: string;
  lead: string;
}

/** Kepala halaman bersama untuk semua halaman tingkat atas. */
export function PageHeader({ title, lead }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b bg-hero-light pb-14 pt-36 sm:pb-20 sm:pt-44">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 dark:opacity-20" />
      <div className="container-max relative">
        <FadeIn>
          <h1 className="h-display max-w-4xl text-balance text-4xl text-foreground sm:text-6xl">{title}</h1>
        </FadeIn>
        <FadeIn delay={0.08}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p>
        </FadeIn>
      </div>
    </section>
  );
}
