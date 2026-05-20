import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgenQ – NINA SDK Demo",
  description: "Experience NINA, the AI Product Assistant by AgenQ, embedded inside a live SaaS dashboard.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
