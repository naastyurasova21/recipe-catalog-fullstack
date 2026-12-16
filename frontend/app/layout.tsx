
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Каталог рецептов",
  description: "Кулинарная коллекция — идеи для завтрака, обеда и ужина.",
  icons: {
    icon: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
