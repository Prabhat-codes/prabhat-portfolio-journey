import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Tracker from "@/components/Tracker";
import { themeScript, noscriptStyle } from "@/lib/headScripts";
import MotionPrefs from "@/components/MotionPrefs";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  metadataBase: new URL("https://prabhat-portfolio-journey.vercel.app"),
  openGraph: { type: "profile", firstName: "Prabhat", lastName: "Namdharani", siteName: "Prabhat Namdharani · From code to customers", url: "/", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/", types: { "text/markdown": "/prabhat.md" } },
  title: "Prabhat Namdharani · From code to customers",
  description: "The story of an engineer becoming a product manager. Wells Fargo → XLRI → what's next.",
};

export const viewport: Viewport = { themeColor: "#0c0a14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript dangerouslySetInnerHTML={{ __html: noscriptStyle }} />
      </head>
      <body>
        <MotionPrefs>
        <a href="#top" className="skip-link">Skip to content</a>
        {children}
        <Tracker />
        <Analytics />
        <SpeedInsights />
        </MotionPrefs>
      </body>
    </html>
  );
}
