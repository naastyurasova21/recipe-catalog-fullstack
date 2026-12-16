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

const themeScript = `
  try {
    const theme = localStorage.getItem("theme");
    document.documentElement.dataset.theme =
      theme === "dark" ? "dark" : "light";
  } catch {
    document.documentElement.dataset.theme = "light";
  }
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>

      <body>
        <Navigation />
        {children}
        <ScrollTop />
      </body>
    </html>
  );
}