import type { Metadata } from "next";
import ScrollTop from "./components/ScrollTop";
import "./globals.css";
import Navigation from "./components/Navigation";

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
    <html lang="ru" suppressHydrationWarning>
      <body>
        <Navigation />
        {children}
        <ScrollTop />
      </body>
    </html>
  );
}