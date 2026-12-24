import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mentaha Ezzine | AI automation, networks and security",
  description:
    "Network and systems engineering student in Tunis and freelance AI automation specialist: n8n workflows, self-hosted cloud, security monitoring. Available on Upwork.",
};

export const viewport: Viewport = {
  themeColor: "#DDE8E3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
