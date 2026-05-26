import type { Metadata } from "next";
import { Inter, DM_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HRPro — Phần Mềm Quản Lý Nhân Sự Toàn Diện",
  description:
    "Giải pháp HR all-in-one: quản lý nhân viên, chấm công, phép nghỉ, lương thưởng. Tiết kiệm 80% thời gian hành chính nhân sự.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${inter.variable} ${dmSans.variable}`}>
      <body style={{ fontFamily: "var(--font-inter), sans-serif" }} className="antialiased">
        {children}
      </body>
    </html>
  );
}
