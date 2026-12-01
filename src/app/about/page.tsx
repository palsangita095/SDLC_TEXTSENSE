import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import CustomerFeedbackMeaningful from "@/components/about/CustomerFeedbackMeaningful";
import FullStorySection from "@/components/about/FullStorySection";
import BeforeAfterSection from "@/components/about/BeforeAfterSection";
import HowItWorksSection from "@/components/about/HowItWorksSection";
import AnalysisShowcaseSection from "@/components/about/AnalysisShowcaseSection";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import WhyTextsenseSection from "@/components/about/WhyTextsenseSection";
import TeamsSupportSection from "@/components/about/TeamsSupportSection";
import BigInsightSection from "@/components/about/BigInsightSection";

export const metadata: Metadata = {
  title: "About | TEXTSENSE",
  description:
    "TEXTSENSE transforms raw reviews, complaints, and suggestions into clear, actionable intelligence using AI-powered sentiment analysis and feedback analytics.",
};

export default function AboutPage() {
  return (
    <main className="custom-container">
      <AboutHero />
      <CustomerFeedbackMeaningful />
      <FullStorySection />
      <BeforeAfterSection />
      <HowItWorksSection />
      <AnalysisShowcaseSection />
      <MissionVisionSection />
      <WhyTextsenseSection />
      <TeamsSupportSection />
      <BigInsightSection />
    </main>
  );
}
