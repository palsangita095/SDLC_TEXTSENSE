import type { Metadata } from "next";
import SetPasswordScreen from "@/components/auth/SetPasswordScreen";

export const metadata: Metadata = {
  title: "Set Password | TEXTSENSE",
  description: "Create a new password to secure your TEXTSENSE account.",
};

export default function SetPasswordPage() {
  return <SetPasswordScreen />;
}
