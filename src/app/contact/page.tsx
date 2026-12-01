import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactSupportCards from "@/components/contact/ContactSupportCards";
import ContactFormSection from "@/components/contact/ContactFormSection";
import ContactFaqSection from "@/components/contact/ContactFaqSection";
import ContactCtaSection from "@/components/contact/ContactCtaSection";

export const metadata: Metadata = {
  title: "Contact | TEXTSENSE",
  description:
    "Contact TEXTSENSE for product support, sales enquiries, or general questions about AI-powered customer feedback intelligence.",
};

export default function ContactPage() {
  return (
    <main className="custom-container">
      <ContactHero />
      <ContactSupportCards />
      <ContactFormSection />
      <ContactFaqSection />
      <ContactCtaSection />
    </main>
  );
}
