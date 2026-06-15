import Link from 'next/link';
import './globals.css';

export const metadata = {
  title:       'Lab 10 — SSR',
  description: 'Next.js Server-Side Rendering demo',
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body>
        <nav className="nav">
          <Link href="/" className="nav__brand">Lab 10 · SSR</Link>
          <Link href="/status">System Status</Link>
          <Link href="/product/1">Product</Link>
          <Link href="/search">Search</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
