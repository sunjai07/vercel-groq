import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zoho Dev AI",
  description: "AI coding assistant for Zoho CRM development"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
