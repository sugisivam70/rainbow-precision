import type { Metadata } from "next";
import { HomeClient } from "@/components/pages/HomeClient";

export const metadata: Metadata = {
  title: "RAINBOW PRECISION | Precision Engineering & 5-Axis CNC Manufacturing",
  description:
    "Precision-engineered components and advanced 3-axis, 4-axis & 5-axis CNC manufacturing in Peenya 2nd Stage, Bengaluru for aerospace, automobile, automation, defence, electronics & hydraulics.",
};

export default function HomePage() {
  return <HomeClient />;
}
