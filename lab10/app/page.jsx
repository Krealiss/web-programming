import Link from 'next/link';

const TASKS = [
  {
    href:    '/status',
    num:     'Task 1',
    title:   'System Status',
    desc:    'Серверний час і заголовки запиту — дані у View Source',
  },
  {
    href:    '/product/1',
    num:     'Task 2 & 3',
    title:   'Product Detail',
    desc:    'Динамічний маршрут /product/[id] + гібридний рендеринг',
  },
  {
    href:    '/product/9999',
    num:     'Task 2 (404)',
    title:   'Not Found',
    desc:    'ID 9999 — сервер повертає 404 замість порожнього компонента',
  },
  {
    href:    '/search?q=phone',
    num:     'Task 4',
    title:   'SSR Search',
    desc:    'Пошук через URL query — оновлення сторінки зберігає результати',
  },
];

export default function Home() {
  return (
    <main className="page">
      <p className="label">Лабораторна робота 10</p>
      <h1>Server-Side Rendering з Next.js</h1>
      <p style={{ color: 'var(--muted)', marginTop: 8 }}>
        Оберіть завдання для перегляду
      </p>

      <div className="task-grid">
        {TASKS.map(t => (
          <Link key={t.href} href={t.href} className="task-card">
            <span className="tag">{t.num}</span>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
