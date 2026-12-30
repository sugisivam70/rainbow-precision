import type { Metadata } from "next";
import { ProjectsClient } from "@/components/pages/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects & Our Customers | Precision CNC Components & OEM Portfolio",
  description:
    "View authentic precision CNC machined components produced by Rainbow Precision alongside our documented customer portfolio including Titan Engineering, TATA Advanced Systems, TONBO Imaging, Xometry & more.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
