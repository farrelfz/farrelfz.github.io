import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { About } from "@/components/sections/About";
import { ResearchInterests } from "@/components/sections/ResearchInterests";
import { Recognition } from "@/components/sections/Recognition";
import { WritingPreview } from "@/components/sections/WritingPreview";
import { SiteProof } from "@/components/sections/SiteProof";
import { Contact } from "@/components/sections/Contact";

const Index = () => {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <About />
      <ResearchInterests />
      <Recognition />
      <WritingPreview />
      <SiteProof />
      <Contact />
    </>
  );
};

export default Index;
