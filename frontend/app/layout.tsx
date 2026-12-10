import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Leafwise — Plant health, made clear",
  description:
    "A little clarity. A healthier harvest. Upload a leaf photo and explore AI-powered insights for the plants you care about.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Apply the saved app theme before first paint (app pages only style off it). */}
        <Script id="leafwise-theme" strategy="beforeInteractive">
          {`try{var t=window.localStorage.getItem("leafwise:theme");if(t==="dark"||t==="light"){document.documentElement.dataset.theme=t;}}catch(e){}`}
        </Script>
        {children}
      </body>
    </html>
  );
}
