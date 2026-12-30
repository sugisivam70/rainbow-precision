import type { Metadata } from "next";
import { IndustriesClient } from "@/components/pages/IndustriesClient";

export const metadata: Metadata = {
  title: "Industries We Serve | Aerospace, Auto, Automation, Defence, Electronics & Hydraulics",
  description:
    "Discover how Rainbow Precision serves six core sectors — Aerospace, Automobile, Automation, Defence, Electronics, and Hydraulics — from our Peenya, Bengaluru CNC facility.",
};

export default function IndustriesPage() {
  return <IndustriesClient />;
}
