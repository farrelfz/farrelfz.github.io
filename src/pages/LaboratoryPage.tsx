import { PageHeader } from "@/components/layout/PageHeader";
import { PhysicsPlayground } from "@/components/sections/PhysicsPlayground";
import { ChaosLab } from "@/components/sections/ChaosLab";

const LaboratoryPage = () => {
  return (
    <>
      <PageHeader
        title="Laboratorium di browser"
        lead="Dua percobaan yang dihitung langsung di perangkatmu. Ubah parameternya, bandingkan hasilnya, dan unduh datanya."
      />
      <PhysicsPlayground />
      <ChaosLab />
    </>
  );
};

export default LaboratoryPage;
