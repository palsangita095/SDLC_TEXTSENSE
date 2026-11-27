import type { Metadata } from "next";
import VerificationScreen from "@/components/auth/VerificationScreen";

export const metadata: Metadata = {
  title: "Verification Code | TEXTSENSE",
  description: "Enter the verification code sent to your email address.",
};

export default function VerificationPage() {
  return <VerificationScreen />;
}
