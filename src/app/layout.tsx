import type { Metadata } from "next";
import "./globals.css";
import { PressRail } from "@/components/press-rail";

export const metadata: Metadata = {
  title: {
    default: "IMPRINT — a novel a day, set like a first edition",
    template: "%s · IMPRINT",
  },
  description:
    "A daily novel press. Seven phases — premise, spine, line, plates, ornament, proof, KDP imprint sheet — turn free AI models into a typeset, print-ready 6×9 novel every day.",
};

function Fonts() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..700&family=IBM+Plex+Mono:wght@400;500&display=swap"
      />
    </>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-paper text-ink" suppressHydrationWarning>
        <Fonts />
        <PressRail />
        <div className="md:pl-14">{children}</div>
      </body>
    </html>
  );
}
