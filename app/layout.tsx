import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "커서 사용법 가이드",
  description: "커서(Cursor) 에디터 사용법을 배우는 전자책",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
