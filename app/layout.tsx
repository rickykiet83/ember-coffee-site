import type { Metadata } from "next";
import { IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import RevealObserver from "@/components/RevealObserver";
import "./globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
});

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Ember Coffee Roasters | Small-batch Vietnamese coffee, Wollongong",
  description:
    "Vietnamese coffee from the Central Highlands, roasted in small batches in Wollongong and posted fresh to home brewers across Australia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      className={`${plex.variable} ${grotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Hide data-reveal sections only when JavaScript is running. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('reveal-ready')",
          }}
        />
      </head>
      <body>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
