import type { Metadata } from "next";
import { CapabilitiesClient } from "@/components/pages/CapabilitiesClient";

export const metadata: Metadata = {
  title: "Products & Manufacturing Capabilities | 3, 4 & 5-Axis CNC Machining",
  description:
    "Explore Rainbow Precision's 3-axis, 4-axis, and 5-axis CNC machining, CNC turning, engraving, outsourced EDM, DFM, CAM programming, and genuine component portfolio.",
};

export default function CapabilitiesPage() {
  return <CapabilitiesClient />;
}
