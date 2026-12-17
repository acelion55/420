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
  title: "Hariom Constructions | Building the Future with Nature",
  description:
    "Established in 2012. First major milestone: Manipal University, Jaipur. 300+ projects completed and ₹200+ Crore execution value across residential mansions, commercial destinations, and engineered materials.",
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
