import type { Metadata } from "next";
import { InfrastructureClient } from "@/components/pages/InfrastructureClient";

export const metadata: Metadata = {
  title: "Infrastructure & Machinery | 12 CNC Machining Centres in Peenya",
  description:
    "Explore Rainbow Precision's 12 CNC machining centres (HURCO VC500i 5-axis, TWIN HORN VC850/VC650, YANTRANG VC1350/VC850/VC500), metrology lab (CMM, VMM), and Peenya facility.",
};

export default function InfrastructurePage() {
  return <InfrastructureClient />;
}
