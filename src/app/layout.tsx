import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "مِرقاة | MIRQAH — اكتشف إمكاناتك واصنع فرصتك",
  description: "منصة ذكية لاكتشاف المهارات والوصول إلى الفرص التعليمية والمهنية المناسبة.",
  applicationName: "MIRQAH"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
