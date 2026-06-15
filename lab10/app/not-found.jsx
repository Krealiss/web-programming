import Link from 'next/link';

// Next.js рендерить цей файл з HTTP-статусом 404
// коли будь-який серверний компонент викликає notFound()
export default function NotFound() {
  return (
    <main className="page" style={{ textAlign: 'center', paddingTop: 80 }}>
      <p style={{ fontSize: 64, marginBottom: 16 }}>🔍</p>
      <h1>404 — Not Found</h1>
      <p style={{ color: 'var(--muted)', marginTop: 8, marginBottom: 24 }}>
        Продукт з таким ID не існує або був видалений.
      </p>
      <Link href="/" className="btn" style={{ textDecoration: 'none' }}>
        На головну
      </Link>
    </main>
  );
}
