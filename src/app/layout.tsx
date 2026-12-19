import type { Metadata } from "next";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hari Om Group | From Vision to Reality — Design. Develop. Supply. Build.",
  description:
    "Three independent divisions united under one vision: Hari Om Construction & Material Suppliers, Hari Om Construction Architects, and The Dusk.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--ro-white)] text-[var(--ro-dark)] selection:bg-[var(--ro-crimson)] selection:text-white">
        {children}
      </body>
    </html>
  );
}
