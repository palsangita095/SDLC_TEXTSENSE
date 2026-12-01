import type { Metadata } from "next";
import HowItWorksHero from "@/components/howitworks/HowItWorksHero";
import CustomerVoiceSteps from "@/components/howitworks/CustomerVoiceSteps";
import UnstructuredFeedbackSection from "@/components/howitworks/UnstructuredFeedbackSection";
import SingleMessageSection from "@/components/howitworks/SingleMessageSection";
import PowerfulAnalysisSection from "@/components/howitworks/PowerfulAnalysisSection";
import FeedbackDashboardSection from "@/components/howitworks/FeedbackDashboardSection";
import BetterDecisionsSection from "@/components/howitworks/BetterDecisionsSection";
import HowItWorksCta from "@/components/howitworks/HowItWorksCta";

export const metadata: Metadata = {
  title: "How It Works | TEXTSENSE",
  description:
    "Discover how TEXTSENSE uses AI-powered text analytics to understand customer sentiment, identify keywords and reveal meaningful patterns in feedback.",
};

export default function HowItWorksPage() {
  return (
    <main className="custom-container">
      <HowItWorksHero />
      <CustomerVoiceSteps />
      <UnstructuredFeedbackSection />
      <SingleMessageSection />
      <PowerfulAnalysisSection />
      <FeedbackDashboardSection />
      <BetterDecisionsSection />
      <HowItWorksCta />
    </main>
  );
}
