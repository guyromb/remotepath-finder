import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RemotePath Finder | 90-Day Remote Job Roadmap Generator",
  description: "Interactive decision-tree tool analyzing your skills & constraints to generate a personalized 90-day roadmap to your first remote job. Free skills assessment, curated resources & progress tracking for career changers and recent graduates.",
  keywords: "remote work, work from home, remote jobs, career change, entry level remote, virtual assistant, data entry jobs, no experience remote",
  authors: [{ name: "RemotePath Finder" }],
  openGraph: {
    title: "RemotePath Finder - Your Personalized 90-Day Remote Work Plan",
    description: "Stop wasting time on contradictory advice. Get a personalized 90-day action plan based on your actual skills, equipment, and constraints.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={dmSans.variable}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
          crossOrigin="anonymous"
        />
      </head>
      <body 
        className={`${dmSans.className} min-h-screen bg-[#FEF3C7] text-gray-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}