import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta"
});

export const metadata: Metadata = {
  title: "AuroraDrive X12 | BLDC Motor Presentation",
  description:
    "Immersive presentation detailing the AuroraDrive X12 BLDC motor platform with engineering insights, performance metrics, and deployment roadmaps.",
  openGraph: {
    title: "AuroraDrive X12 | BLDC Motor Presentation",
    description:
      "Discover the design thinking, performance envelope, and integration blueprint behind the AuroraDrive X12 best-in-class BLDC motor.",
    url: "https://agentic-5118c99d.vercel.app",
    type: "website",
    siteName: "AuroraDrive X12"
  }
};

export const viewport = {
  themeColor: "#0b1221"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
