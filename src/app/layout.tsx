import type { Metadata, Viewport } from "next";
import "./toss-fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "WORKUP — 현장의 일이 이어지다",
  description: "건설 현장 일감과 동료, 경력을 잇는 곳",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
