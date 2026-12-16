"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Navigation() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <nav className="main-navigation" aria-label="Основная навигация">
      <div className="navigation-top">
        <div className="header-brand">
          <span className="brand-dot" />
          <span className="brand-name">
            Кулинарная коллекция
          </span>
        </div>

        <ThemeToggle />
      </div>

      <div className="navigation-tabs">
        <Link
          href="/"
          className={`navigation-tab ${!isAdmin ? "active" : ""}`}
          aria-current={!isAdmin ? "page" : undefined}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 7v14M3 4h4a5 5 0 0 1 5 5 5 5 0 0 1 5-5h4v15h-4a5 5 0 0 0-5 2 5 5 0 0 0-5-2H3z" />
          </svg>

          Каталог рецептов
        </Link>

        <Link
          href="/admin"
          className={`navigation-tab ${isAdmin ? "active" : ""}`}
          aria-current={isAdmin ? "page" : undefined}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20H4V4h12" />
            <path d="m14 14 7-7-3-3-7 7-1 4z" />
          </svg>

          Управление каталогом
        </Link>
      </div>
    </nav>
  );
}