import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PredictStage } from "@/components/sections/PredictStage";
import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="home" className="border-b bg-hero-light pb-14 pt-28 lg:pb-20 lg:pt-36">
      <div className="container-max grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 lg:col-span-5 lg:pt-6"
        >
          <h1 className="h-display text-balance text-5xl text-foreground sm:text-6xl lg:text-[4.25rem]">{profile.name}</h1>
          <p className="text-lg font-semibold leading-snug text-foreground">
            Physics Education Researcher dan EdTech Developer di {profile.institution}
          </p>
          <p className="max-w-prose text-base leading-relaxed text-muted-foreground sm:text-lg">{profile.tagline}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild size="lg" className="rounded-xl">
              <Link to="/projects" id="hero-cta-projects">
                Lihat proyek <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-xl bg-card hover:bg-muted hover:text-foreground">
              <Link to="/cv">
                <FileText /> Buka CV
              </Link>
            </Button>
          </div>
        </m.div>
        <div className="lg:col-span-7">
          <PredictStage />
        </div>
      </div>
    </section>
  );
}
