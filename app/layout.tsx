// app/layout.tsx
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { AppBanner } from "@/components/layout/AppBanner";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "动漫屋_在线漫画_为看漫画的人而生",
  description: "原创国漫,日本漫画,港台漫画,韩国漫画,欧美漫画,好漫画,为看漫画的人而生。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="zh-CN">
      <body className="font-sans bg-dm5-bg text-dm5-text-primary antialiased">
        <div className="mx-auto max-w-3xl bg-white">
          <AppBanner />
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}