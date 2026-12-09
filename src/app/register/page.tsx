import type { Metadata } from "next";
import { RegisterView } from "@/components/auth/AuthViews";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Register",
  description: `Create your ${SITE_CONFIG.name} workspace. Start free on the Beginner plan, import your spreadsheet and print QR labels the same day.`,
  alternates: { canonical: "/register" },
};

export default function RegisterPage() {
  return <RegisterView />;
}
