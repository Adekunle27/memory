import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Museum of Possible Lives — Flowstep",
  description:
    "Every choice creates another version of you. Walk through the lives you never lived — an interactive prototype exhibition.",
  metadataBase: new URL("https://museum-of-possible-lives.vercel.app"),
  openGraph: {
    title: "The Museum of Possible Lives",
    description:
      "Every choice creates another version of you. This is where they live.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0908",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}>
      <body className="font-sans bg-void text-parchment antialiased">
        {children}
      </body>
    </html>
  );
}
