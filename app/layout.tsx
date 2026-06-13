import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Scanner for Shopify – Scan Apps for Compliance Violations",
  description: "Automatically scan your Shopify apps for GDPR compliance issues, data collection practices, and cookie usage. Generate compliance reports in minutes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c12e139b-b0ed-4d96-b4c6-97d98d74fc7a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
