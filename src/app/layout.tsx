import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./depth3d.css";
import "./luxe.css";
import "./lifecycle3d.css";
import "./hero3d.css";
import "./footer-end.css";
import "./ama-chat.css";
import { LayoutShell } from "@/components/LayoutShell";
import { SITE_CONFIG } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "The Magic Tracker | Asset Tracking, Maintenance & Reporting",
    template: "%s | The Magic Tracker",
  },
  description:
    "Every asset your organization owns, in one place. Track equipment from purchase to write-off, schedule maintenance before it is due, and know who has what, with QR labels anyone can scan.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("mt.theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme:dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})();`,
          }}
        />
        {/* Salesforge: remember first-landing utm_* values and expose window.salesforgeTracking() for the contact form. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var K="sf.utm",N=["source","medium","campaign","term","content"];try{if(!sessionStorage.getItem(K)){var q=new URLSearchParams(location.search),u={};N.forEach(function(n){var v=q.get("utm_"+n);if(v)u[n]=v});sessionStorage.setItem(K,JSON.stringify(u))}}catch(e){}window.salesforgeTracking=function(){var u={};try{u=JSON.parse(sessionStorage.getItem(K)||"{}")}catch(e){}return{page:{url:location.href,title:document.title},utm:u}}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--app-bg)] text-[var(--app-text)]">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
