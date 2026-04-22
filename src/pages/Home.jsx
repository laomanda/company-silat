import PageWrapper from "../components/layout/PageWrapper";
import SEO from "../components/common/SEO";
import HeroSection from "../components/sections/HeroSection";
import LegacyIntroSection from "../components/sections/LegacyIntroSection";
import AboutBookSection from "../components/sections/AboutBookSection";
import ChapterMapSection from "../components/sections/ChapterMapSection";
import HistoricalRootsSection from "../components/sections/HistoricalRootsSection";
import PhilosophyHighlightsSection from "../components/sections/PhilosophyHighlightsSection";
import InnerDimensionSection from "../components/sections/InnerDimensionSection";
import BookPreviewSection from "../components/sections/BookPreviewSection";
import AudienceSection from "../components/sections/AudienceSection";
import FinalCTASection from "../components/sections/FinalCTASection";

export default function Home() {
  return (
    <PageWrapper>
      <SEO title="Beranda" />
      <HeroSection />
      <LegacyIntroSection />
      <AboutBookSection />
      <ChapterMapSection />
      <HistoricalRootsSection />
      <PhilosophyHighlightsSection />
      <InnerDimensionSection />
      <BookPreviewSection />
      <AudienceSection />
      <FinalCTASection />
    </PageWrapper>
  );
}
