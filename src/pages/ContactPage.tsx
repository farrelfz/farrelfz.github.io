import { Contact } from "@/components/sections/Contact";
import { PageHeader } from "@/components/layout/PageHeader";

const ContactPage = () => (
  <>
    <PageHeader
      title="Let's Connect"
      lead="Research collaborations, EdTech partnerships, speaking invitations, or just a great conversation about the future of physics education — I'm open to all of it."
    />
    <Contact />
  </>
);

export default ContactPage;
