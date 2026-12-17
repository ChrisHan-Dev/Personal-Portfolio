import { ContactFooter } from "@/components/ContactFooter";
import { ExperienceLedger } from "@/components/ExperienceLedger";
import { HeroIntro } from "@/components/HeroIntro";
import { InteractiveDotGrid } from "@/components/InteractiveDotGrid";
import { ProofOfWorkSection } from "@/components/ProofOfWorkSection";
import { SectionIndexRail } from "@/components/SectionIndexRail";
import { StackMatrix } from "@/components/StackMatrix";
import { TopBar } from "@/components/TopBar";
import { getAvailableMediaMap } from "@/lib/media";

export default function HomePage() {
  const availableMedia = getAvailableMediaMap();

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#FFFFFF]">
      {/* Full-Screen Interactive Dot-Grid Canvas */}
      <InteractiveDotGrid />

      {/* Minimal Top Bar & Desktop Left Index Rail */}
      <TopBar />
      <SectionIndexRail />

      {/* Editorial Content Spine */}
      <div className="relative z-10 lg:pl-20 xl:pl-60">
        <main>
          <HeroIntro />
          <ExperienceLedger />
          <ProofOfWorkSection availableMedia={availableMedia} />
          <StackMatrix />
        </main>
        <ContactFooter />
      </div>
    </div>
  );
}
