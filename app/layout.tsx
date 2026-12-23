import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "纸上七卷",
  description: "七本可以拿下来翻开的书",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
