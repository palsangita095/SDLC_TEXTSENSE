import type { Metadata } from "next";
import ForgotPasswordScreen from "@/components/auth/ForgotPasswordScreen";

export const metadata: Metadata = {
  title: "Forgot Password | TEXTSENSE",
  description: "Reset your TEXTSENSE account password.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordScreen />;
}
