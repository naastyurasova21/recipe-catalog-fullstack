"use client";

export default function Error() {
  return (
    <main className="container">
      <section className="state-message error-state" role="alert">
        <h2>Не удалось загрузить данные</h2>

        <p>
          Возможно, сервер временно недоступен.
          Попробуйте ещё раз.
        </p>

        <button
          className="retry-button"
          onClick={() => window.location.reload()}
        >
          Попробовать снова
        </button>
      </section>
    </main>
  );
}