import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navigation from "@/components/layout/Navigation";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SimWork - The Future of Work Simulation",
  description: "Prove your skills. Play your job. An immersive 2.5D simulation platform that replicates the future of work with real tools and AI-generated quests.",
  keywords: ["simulation", "work", "hiring", "skills", "assessment", "freelancer", "AI", "game", "2.5D", "office"],
  authors: [{ name: "SimWork Team" }],
  creator: "SimWork",
  publisher: "SimWork",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://simwork.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SimWork - The Future of Work Simulation",
    description: "Prove your skills. Play your job. An immersive 2.5D simulation platform that replicates the future of work.",
    url: "https://simwork.dev",
    siteName: "SimWork",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SimWork - The Future of Work Simulation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SimWork - The Future of Work Simulation",
    description: "Prove your skills. Play your job. An immersive 2.5D simulation platform that replicates the future of work.",
    images: ["/og-image.png"],
    creator: "@SimWorkPlatform",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "https://raw.githubusercontent.com/HunterHo07/Portfolio_1/refs/heads/main/images/logo.webp",
    shortcut: "https://raw.githubusercontent.com/HunterHo07/Portfolio_1/refs/heads/main/images/logo.webp",
    apple: "https://raw.githubusercontent.com/HunterHo07/Portfolio_1/refs/heads/main/images/logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <Navigation />
        <main style={{ paddingTop: '80px' }}>
          {children}
        </main>
        <Navigation variant="footer" />
      </body>
    </html>
  );
}
