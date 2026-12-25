import { TimelineSection } from "@/components/sections/TimelineSection";
import { PageHeader } from "@/components/layout/PageHeader";

const TimelinePage = () => (
  <>
    <PageHeader
      title="The Timeline"
      lead="A chronological story of research, building, publishing, and growth — from first simulations to founding a physics education ecosystem."
    />
    <TimelineSection />
  </>
);

export default TimelinePage;
