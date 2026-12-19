import type { Metadata } from "next";
import "@fontsource-variable/noto-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "UZI Express Clinic | УЗИ на дому",
  description: "Профессиональная выездная ультразвуковая диагностика",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
