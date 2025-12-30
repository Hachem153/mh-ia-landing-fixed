import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "MH IA – Automation & AI Systems for Service Businesses and Agencies",
  description: "MH IA helps service businesses, agencies, and online entrepreneurs build custom chatbots, workflow automations, and client acquisition systems using AI and tools like n8n.",
  keywords: ["MH IA", "AI chatbots", "n8n automation", "workflow automation", "lead generation", "WhatsApp chatbot", "business automation", "AI services"],
  authors: [{ name: "MH IA" }],
  openGraph: {
    title: "MH IA – Automation & AI Systems for Service Businesses and Agencies",
    description: "Custom chatbots, n8n automations, and lead generation systems that save you time and bring you more clients.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}

        {/* 
          TODO: LEMON SQUEEZY CONFIGURATION
          1. Uncomment the Script tag below when your Lemon Squeezy store is ready.
          2. Ensure the 'src' is correct (Default: https://assets.lemonsqueezy.com/lemon.js).
          3. This script enables the 'checkout overlay' (popup) behavior for your payment buttons.
        */}
        {/*
        <Script
          src="https://assets.lemonsqueezy.com/lemon.js"
          strategy="lazyOnload"
          data-lemon-squeezy
        />
        */}
      </body>
    </html>
  );
}
