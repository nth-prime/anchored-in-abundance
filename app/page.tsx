import { AboutSection } from "@/components/sections/AboutSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { InvitationSection } from "@/components/sections/InvitationSection";
import { RecognitionSection } from "@/components/sections/RecognitionSection";
import { SpaceOffersSection } from "@/components/sections/SpaceOffersSection";
import { TransformationSection } from "@/components/sections/TransformationSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <RecognitionSection />
      <SpaceOffersSection />
      <TransformationSection />
      <InvitationSection />
      <AboutSection />
    </>
  );
}
