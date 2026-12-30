import type { Metadata } from "next";
import { ContactClient } from "@/components/pages/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us & Request a Quote | Peenya 2nd Stage, Bengaluru",
  description:
    "Contact Rainbow Precision in Peenya 2nd Stage, Bengaluru. Call +91 76766 72012, email precisionrainbow@gmail.com, or submit your RFQ and engineering drawings.",
};

export default function ContactPage() {
  return <ContactClient />;
}
