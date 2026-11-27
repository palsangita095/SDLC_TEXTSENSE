import type { Metadata } from "next";
import RegisterScreen from "@/components/auth/RegisterScreen";

export const metadata: Metadata = {
  title: "Create Account | TEXTSENSE",
  description:
    "Create your TEXTSENSE account to start analyzing customer feedback with AI-powered sentiment insights.",
};

export default function RegisterPage() {
  return <RegisterScreen />;
}
