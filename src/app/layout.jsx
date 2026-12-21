import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";

import Footer from "@/components/shared/Footer";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Serif display font for headings, logo and quotes (variable weight: 400-900)
const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const siteUrl =
  process.env.BETTER_AUTH_URL?.replace(/\/+$/, "") ||
  "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Wanderlast",
    template: "%s · Wanderlast",
  },
  description:
    "Explore breathtaking destinations and create unforgettable memories with our curated travel experiences.",
  openGraph: {
    title: "Wanderlast",
    description:
      "Explore breathtaking destinations and create unforgettable memories with our curated travel experiences.",
    url: siteUrl,
    siteName: "Wanderlast",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
