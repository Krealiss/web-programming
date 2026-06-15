// Task 2: динамічний маршрут — Next.js підставляє [id] з URL
// Task 3: гібридний рендеринг — назва/опис через SSR, кнопка через Client Component

import { notFound } from 'next/navigation';
import Link         from 'next/link';
import StockCounter from '@/components/StockCounter';

// generateMetadata — SEO мета-теги теж генеруються на сервері
export async function generateMetadata({ params }) {
  const res = await fetchProduct(params.id);
  if (!res) return { title: 'Not Found' };
  return { title: res.title, description: res.description };
}

async function fetchProduct(id) {
  // cache: 'no-store' — SSR без кешу, свіжі дані на кожен запит
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: 'no-store',
  });

  // Task 2: якщо API повернув 404 — сервер відповідає 404 одразу,
  // не рендеримо порожній компонент і не перевіряємо на клієнті
  if (!res.ok) return null;
  return res.json();
}

export default async function ProductPage({ params }) {
  const product = await fetchProduct(params.id);

  // Task 2: notFound() кидає Next.js-виключення яке рендерить app/not-found.jsx
  // з правильним HTTP-статусом 404 — важливо для пошукових роботів
  if (!product) notFound();

  return (
    <main className="page">
      <p className="label">
        <Link href="/">← Назад</Link>&nbsp;&nbsp;Task 2 & 3 · /product/{params.id}
      </p>

      <div className="product-layout">
        {/* ліва колонка — зображення */}
        <div>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-img"
          />
        </div>

        {/* права колонка */}
        <div>
          {/* Task 3: title і description — SSR для SEO.
              Зробіть View Source — вони вже у HTML без JavaScript */}
          <span className="badge">{product.category}</span>
          <h1>{product.title}</h1>
          <p style={{ color: 'var(--muted)', marginTop: 8 }}>{product.description}</p>
          <p className="price">${product.price}</p>
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>
            ⭐ {product.rating} · {product.brand ?? 'No brand'}
          </p>

          {/* Task 3: StockCounter — Client Component.
              Заголовок видимий одразу (SSR), кнопка стає активною після hydration */}
          <StockCounter
            initialStock={product.stock}
            productId={product.id}
          />
        </div>
      </div>

      <div className="note" style={{ marginTop: 24 }}>
        <strong>Hydration:</strong> відкрийте DevTools → Network → відключіть JS
        і перезавантажте. Назва і ціна залишаться — вони у HTML.
        Кнопка "Додати до кошика" буде видима, але не клікатиметься.
      </div>
    </main>
  );
}
