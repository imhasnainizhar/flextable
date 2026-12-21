import type { Metadata } from "next";
import { Geist_Mono, Inter, Jersey_10 } from "next/font/google";
import type { ReactNode } from "react";
import { TopBar } from "@/components/TopBar";
import { Search } from "@/components/Search";
import { searchIndex } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "flextable: a flexible table type for Rust", template: "%s | flextable" },
  description: "One dynamic container for Rust that works as an array, a dictionary, a record or a set.",
};

// Inter, Jersey 10 and Geist Mono. next/font downloads it at build time
// and serves it from the site itself, so there are no requests to Google.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Jersey 10 is the pixel face used for headlines and labels, as on ix.dev/blaze.
const jersey = Jersey_10({ subsets: ["latin"], weight: "400", variable: "--font-jersey", display: "block" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

// Applied before paint so a saved theme never flashes the other one.
const themeScript = `try{var t=localStorage.getItem("dt-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jersey.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <TopBar />
        {children}
        <Search index={searchIndex()} />
      </body>
    </html>
  );
}
