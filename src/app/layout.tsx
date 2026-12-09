import type { Metadata } from "next";
import Script from "next/script";
import { Space_Grotesk, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const display = Space_Grotesk({ subsets:["latin"], weight:["400","500","600","700"], variable:"--font-display" });
const body = DM_Sans({ subsets:["latin"], weight:["400","500","600","700"], variable:"--font-body" });
const mono = IBM_Plex_Mono({ subsets:["latin"], weight:["400","500","600"], variable:"--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://bellukstudio.my.id"),
  title: { default:"Lukman Akbar — Digital Craft & Engineering", template:"%s · Lukman Akbar" },
  description:"Portfolio of Lukman Akbar — software engineer crafting thoughtful digital products across web, mobile, and backend systems.",
  openGraph:{ title:"Lukman Akbar — Digital Craft & Engineering", description:"Selected work, skills, and experience.", type:"website" },
  robots:{ index:true, follow:true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <Script
          id="theme-preference"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: 'try { if (localStorage.getItem("lukman-theme") === "dark") document.documentElement.classList.add("dark"); } catch {}',
          }}
        />
      </head>
      <body className="font-body">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
