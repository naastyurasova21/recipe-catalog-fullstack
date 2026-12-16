
"use client";

type CuisineOption = {
  id: number;
  name: string;
};

type ToolbarProps = {
  query: string;
  setQuery: (value: string) => void;
  cuisine: string;
  setCuisine: (value: string) => void;
  cuisines: CuisineOption[];
  onRefresh: () => void;
  onRandom: () => void;
  randomLoading: boolean;
  loading: boolean;
};

export default function Toolbar({
  query,
  setQuery,
  cuisine,
  setCuisine,
  cuisines,
  onRefresh,
  onRandom,
  randomLoading,
  loading,
}: ToolbarProps) {
  return (
    <section className="toolbar" aria-label="Фильтры рецептов">
      <label className="search-field" htmlFor="search">
        <span>Поиск рецепта</span>
        <input
          id="search"
          type="search"
          placeholder="Например, паста"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      <label className="select-field" htmlFor="cuisine">
        <span>Кухня</span>
        <select
          id="cuisine"
          value={cuisine}
          onChange={(event) => setCuisine(event.target.value)}
          disabled={loading}
        >
          <option value="">Все кухни</option>

          {cuisines.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      <div className="toolbar-actions">
        <button
          id="refresh"
          className="refresh-button"
          type="button"
          onClick={onRefresh}
          disabled={loading}
        >
          Обновить
        </button>

        <button
          id="random"
          className="random-button"
          type="button"
          onClick={onRandom}
          disabled={randomLoading || loading}
          title="Случайный рецепт"
          aria-label="Случайный рецепт"
        >
          {randomLoading ? "⏳" : "🎲"}
        </button>
      </div>
    </section>
  );
}
