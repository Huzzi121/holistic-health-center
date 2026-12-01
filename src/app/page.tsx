import { HeroSection } from "@/components/hero/HeroSection";
import { BrandIntroductionSection } from "@/components/sections/home/BrandIntroductionSection";
import { CoreServicesSection } from "@/components/sections/home/CoreServicesSection";
import { WhyChooseSection } from "@/components/sections/home/WhyChooseSection";
import { PractitionersPreviewSection } from "@/components/sections/home/PractitionersPreviewSection";
import { EquipmentPreviewSection } from "@/components/sections/home/EquipmentPreviewSection";
import { HealthLibraryPreviewSection } from "@/components/sections/home/HealthLibraryPreviewSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { BeigeSectionDivider } from "@/components/animations/BeigeSectionDivider";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntroductionSection />
      <BeigeSectionDivider />
      <CoreServicesSection />
      <WhyChooseSection />
      <PractitionersPreviewSection />
      <BeigeSectionDivider />
      <EquipmentPreviewSection />
      <HealthLibraryPreviewSection />
      <FinalCTASection tone="ivory" />
    </>
  );
}
