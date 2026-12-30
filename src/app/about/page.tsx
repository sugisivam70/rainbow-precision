import type { Metadata } from "next";
import { AboutClient } from "@/components/pages/AboutClient";

export const metadata: Metadata = {
  title: "About Us | Precision Engineering & Manufacturing Philosophy",
  description:
    "Learn about Rainbow Precision in Peenya, Bengaluru — our mission, vision, quality management philosophy, CAM engineering team, and manufacturing strengths.",
};

export default function AboutPage() {
  return <AboutClient />;
}
