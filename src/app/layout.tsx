import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hariom Constructions | Architecture, Engineering & Material Craft",
  description:
    "Established in 2012. Hariom Constructions designs and builds timeless residential mansions, institutional milestones, and commercial spaces grounded in nature.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--gal-bone)] text-[var(--gal-jet)] selection:bg-[var(--gal-jet)] selection:text-[var(--gal-bone)]">
        {children}
      </body>
    </html>
  );
}
