import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Preloader } from "@/components/Preloader";
import { COMPANY } from "@/data/company";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rainbowprecision.in"),
  title: {
    default: "RAINBOW PRECISION | Precision Engineered. Performance Defined.",
    template: "%s | RAINBOW PRECISION",
  },
  description:
    "Advanced CNC machining and precision engineering solutions in Peenya 2nd Stage, Bengaluru. 12 CNC machining centres serving aerospace, automobile, automation, defence, electronics & hydraulics.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icon-192.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "RAINBOW PRECISION",
    title: "RAINBOW PRECISION | Precision Engineered. Performance Defined.",
    description:
      "12 CNC machining centres (3-axis, 4-axis & 5-axis) in Peenya 2nd Stage, Bengaluru.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    description:
      "Precision engineering and CNC manufacturing company with 12 CNC machining centres in Peenya 2nd Stage, Bengaluru.",
    telephone: COMPANY.phone,
    email: COMPANY.email,
    founder: {
      "@type": "Person",
      name: COMPANY.founder,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "123/4, Balaji Nagar, 11th Cross, Thigalarapalya Main Road, Peenya 2nd Stage",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560058",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${manrope.variable} ${inter.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#F7F8FA] text-[#171C25] antialiased selection:bg-[#F07835] selection:text-white"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Preloader />
        <SmoothScrollProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <FloatingActions />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
