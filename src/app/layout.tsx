import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PulseOps AI - AI-Powered DevOps Copilot",
  description: "Stop reading logs by hand. Let AI tell you what broke, why, and what it's costing you.",
};

export const viewport: Viewport = {
  themeColor: "#070b10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased selection:bg-[#34d399] selection:text-[#070b10]">
        {children}
      </body>
    </html>
  );
}
