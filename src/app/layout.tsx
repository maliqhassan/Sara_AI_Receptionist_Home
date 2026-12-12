import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CallDialog, MobileBar, MotionProvider, ScrollProgress } from "@/components/Chrome";
import { site } from "@/lib/site";

// Fonts are bundled with the site (not loaded from a font company), so visitors' browsers never contact a third party.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Larkspur: the AI receptionist for UK clinics", template: "%s | Larkspur" },
  description:
    "Larkspur's AI receptionist, Iris, answers your clinic's phone when your team can't: she books into your practice system, answers patients' questions and takes messages. Talk to our AI agent now.",
  icons: { icon: "/favicon.svg" },
  openGraph: { type: "website", siteName: site.company, images: ["/images/og.png"] },
};

export const viewport: Viewport = { themeColor: "#1c1c22", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="max-sm:pb-[76px]">
        <a href="#main" className="sr-only z-[100] rounded-full bg-signal px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <MotionProvider>
          <ScrollProgress />
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <MobileBar />
          <CallDialog />
        </MotionProvider>
      </body>
    </html>
  );
}
