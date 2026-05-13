import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import DashboardLayout from "@/components/DashboardLayout";

export const metadata: Metadata = {
  title: "股市分析平台",
  description: "A股市场技术分析与基本面研究平台",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-dark-900 text-gray-200 antialiased">
        <Providers>
          <DashboardLayout>{children}</DashboardLayout>
        </Providers>
      </body>
    </html>
  );
}
