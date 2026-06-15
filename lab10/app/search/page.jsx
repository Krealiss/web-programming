// Task 4: пошук на стороні сервера через URL query параметр ?q=
//
// Чому це краще за client-side пошук:
// 1. Стан у URL — оновлення/шейринг сторінки дають той самий результат
// 2. Сервер повертає готовий HTML — SEO бачить реальні результати
// 3. Немає "Loading..." спінера при першому завантаженні

import Link from 'next/link';

async function searchProducts(query) {
  if (!query.trim()) {
    // без запиту показуємо перші 12 продуктів
    const res = await fetch('https://dummyjson.com/products?limit=12', {
      cache: 'no-store',
    });
    const data = await res.json();
    return data.products;
  }

  const res = await fetch(
    `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=20`,
    { cache: 'no-store' }
  );
  const data = await res.json();
  return data.products;
}

// searchParams — Next.js передає поточні query-параметри URL в Server Component
export default async function SearchPage({ searchParams }) {
  const q        = searchParams.q ?? '';
  const products = await searchProducts(q);

  return (
    <main className="page">
      <p className="label">Task 4 · SSR Search</p>
      <h1>Пошук продуктів</h1>

      {/*
        Звичайна HTML-форма з method GET.
        При сабміті браузер переходить на /search?q=...
        Next.js читає ?q= на сервері і повертає відрендерений HTML.
        JS не потрібен для цього механізму взагалі.
      */}
      <form action="/search" method="GET" className="search-form">
        <input
          name="q"
          defaultValue={q}
          placeholder="Введіть назву продукту..."
          className="search-input"
          autoComplete="off"
        />
        <button type="submit" className="search-btn">Пошук</button>
      </form>

      <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 20 }}>
        {q
          ? `Результати для "${q}": ${products.length} продуктів`
          : `Всі продукти: ${products.length}`
        }
      </p>

      {products.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--muted)', padding: '40px 0' }}>
          Нічого не знайдено за запитом "{q}"
        </p>
      ) : (
        <div className="results-grid">
          {products.map(p => (
            <Link
              key={p.id}
              href={`/product/${p.id}`}
              className="result-card"
              style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
            >
              <img src={p.thumbnail} alt={p.title} />
              <h3>{p.title}</h3>
              <p className="price" style={{ fontSize: 16, marginTop: 4 }}>${p.price}</p>
            </Link>
          ))}
        </div>
      )}

      <div className="note" style={{ marginTop: 24 }}>
        <strong>Перевірка SSR:</strong> введіть пошук і натисніть F5 —
        результати залишаться, бо стан у URL, а не у React state.
        Відкрийте View Source — картки продуктів вже у HTML.
      </div>
    </main>
  );
}
