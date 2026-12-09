import type { Metadata } from "next";
import { MagicTrackerLanding } from "@/components/landing/MagicTrackerLanding";
import "./landing.css";

export const metadata: Metadata = {
  title: "Landing Page",
  description: "Know where every asset is and what it needs next. Track equipment from purchase to write-off, schedule maintenance before it is due, and scan QR labels with any phone camera. Free Beginner plan.",
  alternates: { canonical: "/landing-page" },
};

export default function Page() {
  return <MagicTrackerLanding />;
}
