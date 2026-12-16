import Link from "next/link";

const sections = [
  {
    title: "Рецепты",
    description: "Добавление и редактирование рецептов.",
    href: "/admin/recipes",
    icon: "🍲",
  },
  {
    title: "Кухни",
    description: "Управление кухнями мира.",
    href: "/admin/cuisines",
    icon: "🌍",
  },
  {
    title: "Категории",
    description: "Управление категориями рецептов.",
    href: "/admin/categories",
    icon: "📂",
  },
];

export default function AdminPage() {
  return (
    <main className="container">
      <Link href="/" className="admin-back-button">
        ← Вернуться в каталог
      </Link>
      <header className="admin-header">
        <h1>Панель управления</h1>
        <p>Управляйте рецептами, кухнями и категориями.</p>
      </header>

      <section className="recipes-grid">
        {sections.map((section) => (
          <article className="admin-card" key={section.href}>
            <div className="recipe-content">
              <span style={{ fontSize: "32px" }}>
                {section.icon}
              </span>

              <h2>{section.title}</h2>
              <p>{section.description}</p>

              <Link
                href={section.href}
                className="details-button"
              >
                Перейти →
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}