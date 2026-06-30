import Aurora from "@/components/effects/aurora";
import BackgroundGrid from "@/components/effects/background-grid";
import GradientBlobs from "@/components/effects/gradient-blobs";
import Noise from "@/components/effects/noise";
import Vignette from "@/components/effects/vignette";

import Navbar from "@/components/navigation/navbar";
import HeroContent from "./hero-content";
import HeroCard from "./hero-card";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Background Effects */}
      <Aurora />
      <GradientBlobs />
      <BackgroundGrid />
      <Noise />
      <Vignette />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />

        <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-between px-6 pt-24 lg:px-12">
          <HeroContent />
          <HeroCard />
        </div>
      </div>
    </section>
  );
}