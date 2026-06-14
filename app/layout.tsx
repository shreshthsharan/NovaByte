import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaByte Studios | Cinematic Games & Real-Time Technology",
  description:
    "NovaByte Studios builds cinematic games, multiplayer worlds, and real-time technology for the next era of interactive entertainment.",
  keywords: [
    "NovaByte Studios",
    "gaming startup",
    "game development",
    "real-time technology",
    "multiplayer games",
    "interactive entertainment"
  ],
  openGraph: {
    title: "NovaByte Studios",
    description:
      "Cinematic gaming and technology studio crafting playable worlds, advanced pipelines, and live community experiences.",
    type: "website",
    locale: "en_US",
    siteName: "NovaByte Studios"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#04040A",
  colorScheme: "dark"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
