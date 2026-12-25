import { Teaching as TeachingSection } from "@/components/sections/Teaching";
import { Philosophy } from "@/components/sections/Philosophy";
import { PageHeader } from "@/components/layout/PageHeader";

const TeachingPage = () => (
  <>
    <PageHeader
      title="Engineering Understanding"
      lead="My approach to teaching physics is grounded in cognitive science and human-centered learning design. I don't just teach equations; I help students construct robust mental models of the physical world."
    />
    <TeachingSection />
    <Philosophy />
  </>
);

export default TeachingPage;
