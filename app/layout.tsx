import type { Metadata } from "next";
import "./globals.css";
import "./map.css";
import NavBar from "@/app/components/NavBar";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "大慶夜市美食探索",
  description: "台中大慶夜市美食探索與管理平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body>
        <NavBar />
        <main className="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
