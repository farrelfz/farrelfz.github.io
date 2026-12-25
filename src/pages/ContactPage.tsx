import { Contact } from "@/components/sections/Contact";
import { PageHeader } from "@/components/layout/PageHeader";

const ContactPage = () => (
  <>
    <PageHeader
      title="Mari terhubung"
      lead="Kolaborasi riset, kerja sama EdTech, undangan berbicara, atau sekadar mengobrol tentang masa depan pendidikan fisika. Semuanya boleh."
    />
    <Contact />
  </>
);

export default ContactPage;
