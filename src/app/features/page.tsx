import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import FeaturesHero from "@/components/features/FeaturesHero";
import SentimentAnalysisSection from "@/components/features/SentimentAnalysisSection";
import KeywordInsightsSection from "@/components/features/KeywordInsightsSection";
import FeedbackAnalyticsSection from "@/components/features/FeedbackAnalyticsSection";
import AiInsightsSection from "@/components/features/AiInsightsSection";
import FeaturesProcessSection from "@/components/features/FeaturesProcessSection";
import PlatformPreviewSection from "@/components/features/PlatformPreviewSection";
import WhyFeaturesMatterSection from "@/components/features/WhyFeaturesMatterSection";
import FeaturesFinalCta from "@/components/features/FeaturesFinalCta";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Features | TEXTSENSE",
  description:
    "Explore TEXTSENSE sentiment analysis, keyword insights, feedback analytics, and AI-powered customer intelligence features.",
};

export default function FeaturesPage() {
  return (
    <div className={`bg-white text-[#151A35] ${manrope.className}`}>
      <main className="custom-container">
        <FeaturesHero />
        <SentimentAnalysisSection />
        <KeywordInsightsSection />
        <FeedbackAnalyticsSection />
        <AiInsightsSection />
        <FeaturesProcessSection />
        <PlatformPreviewSection />
        <WhyFeaturesMatterSection />
        <FeaturesFinalCta />
      </main>
    </div>
  );
}
