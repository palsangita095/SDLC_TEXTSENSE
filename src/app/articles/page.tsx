import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import ArticlesHero from "@/components/articles/ArticlesHero";
import FeaturedArticle from "@/components/articles/FeaturedArticle";
import CustomerInsightsSection from "@/components/articles/CustomerInsightsSection";
import LatestInsightsSection from "@/components/articles/LatestInsightsSection";
import SignalsSection from "@/components/articles/SignalsSection";
import MostReadSection from "@/components/articles/MostReadSection";
import ArticlesCtaSection from "@/components/articles/ArticlesCtaSection";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope-family",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Articles | TEXTSENSE",
  description:
    "Explore TEXTSENSE insights on customer feedback, sentiment analysis, AI, and experience analytics.",
};

export default function ArticlesPage() {
  return (
    <div className={`${manrope.variable} bg-white font-inter text-[#151A35]`}>
      <main className="custom-container">
        <ArticlesHero />
        <FeaturedArticle />
        <CustomerInsightsSection />
        <LatestInsightsSection />
        <SignalsSection />
        <MostReadSection />
        <ArticlesCtaSection />
      </main>
    </div>
  );
}
