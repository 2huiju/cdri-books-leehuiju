import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";

import { Header } from "@/shared/layout";

import "./globals.css";
import { Providers } from "./providers";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CERTICOS BOOKS",
    template: "%s | CERTICOS BOOKS",
  },
  description: "도서를 검색하고 마음에 드는 책을 찜해 두는 CERTICOS BOOKS",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body className="min-h-dvh">
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
