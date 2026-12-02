import Hero from "@/components/home/Hero";
import WhyWhatnow from "@/components/home/WhyWhatnow";
import FeaturedGuides from "@/components/home/FeaturedGuides";
import SpotlightVoices from "@/components/home/SpotlightVoices";
import HomeReads from "@/components/home/HomeReads";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0E0C1D]">
      <Hero />
      <WhyWhatnow />
      <FeaturedGuides />
      <SpotlightVoices />
      <HomeReads />
    </div>
  );
}
