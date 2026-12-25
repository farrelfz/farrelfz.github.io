import { Teaching as TeachingSection } from "@/components/sections/Teaching";
import { Philosophy } from "@/components/sections/Philosophy";
import { PageHeader } from "@/components/layout/PageHeader";

const TeachingPage = () => (
  <>
    <PageHeader
      title="Merancang pemahaman"
      lead="Saya mengajar fisika dengan pijakan ilmu kognitif. Bukan sekadar rumus, melainkan membantu siswa membangun model mental yang kokoh tentang dunia fisik."
    />
    <TeachingSection />
    <Philosophy />
  </>
);

export default TeachingPage;
