import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "URBAN Thredz | Digital Visiting Card",
  description:
    "Premium streetwear label URBAN Thredz — discover contact details, socials, and the latest collection highlights.",
  metadataBase: new URL("https://agentic-d78cadcc.vercel.app"),
  openGraph: {
    title: "URBAN Thredz | Digital Visiting Card",
    description:
      "Premium streetwear label URBAN Thredz — discover contact details, socials, and the latest collection highlights.",
    url: "https://agentic-d78cadcc.vercel.app",
    siteName: "URBAN Thredz",
    images: [
      {
        url: "/og-card.png",
        width: 1200,
        height: 630,
        alt: "URBAN Thredz visiting card preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "URBAN Thredz | Digital Visiting Card",
    description:
      "Connect with URBAN Thredz — the streetwear label redefining urban staples.",
    images: ["/og-card.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
