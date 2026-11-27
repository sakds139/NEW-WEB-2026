import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ลานดอกบัวแห่งศรัทธา",
  description: "ชุมชนออนไลน์สำหรับการถวายดอกบัว สวดมนต์ เสี่ยงเซียมซี และทำบุญ",
  manifest: "/manifest.webmanifest"
};

export const viewport: Viewport = {
  themeColor: "#FFFDF8",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
