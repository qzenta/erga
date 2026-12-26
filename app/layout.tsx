import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileActionBar from "@/components/MobileActionBar";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import StructuredData from "@/components/StructuredData";
import { BASE, businessData } from "@/lib/seo";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: { default: "Erga Electrical Services", template: "%s | Erga" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <head>
        <StructuredData data={businessData} />
      </head>
      <body className="min-h-full flex flex-col bg-white text-navy pb-[calc(56px+env(safe-area-inset-bottom))] md:pb-0">
        <a href="#main" className="skip-link">Skip to the content</a>
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1 flex flex-col outline-none">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileActionBar />
        <AnalyticsConsent />
      </body>
    </html>
  );
}
