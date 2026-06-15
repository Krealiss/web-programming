// Server Component — виконується ТІЛЬКИ на сервері при кожному запиті.
// Якщо зробити View Source у браузері — час і заголовки вже будуть у HTML,
// без будь-якого JavaScript на клієнті.
//
// Еквівалент у Pages Router:
//   export async function getServerSideProps(context) {
//     return { props: { time: new Date().toISOString(), ua: context.req.headers['user-agent'] } }
//   }
// App Router робить те саме через Server Component + headers() API.

import { headers } from 'next/headers';

// cache: 'no-store' не потрібен для Server Component — він і так динамічний
// якщо всередині викликається headers() або cookies()
export default function StatusPage() {
  const h          = headers();
  const serverTime = new Date().toLocaleString('uk-UA', { timeZone: 'Europe/Kyiv' });
  const userAgent  = h.get('user-agent')       ?? '—';
  const acceptLang = h.get('accept-language')  ?? '—';
  const host       = h.get('host')             ?? '—';

  const rows = [
    { key: 'Серверний час',    value: serverTime },
    { key: 'Host',             value: host       },
    { key: 'User-Agent',       value: userAgent  },
    { key: 'Accept-Language',  value: acceptLang },
  ];

  return (
    <main className="page">
      <p className="label">Task 1</p>
      <h1>System Status</h1>
      <p style={{ color: 'var(--muted)', marginBottom: 24 }}>
        Дані нижче згенеровані на сервері. Відкрийте{' '}
        <strong>View Page Source</strong> — час вже буде в HTML, без JS.
      </p>

      <div className="card">
        <h2>Інформація про запит</h2>
        <table className="info-table" style={{ marginTop: 16 }}>
          <tbody>
            {rows.map(({ key, value }) => (
              <tr key={key}>
                <th>{key}</th>
                <td><code>{value}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="note">
        <strong>Теорія:</strong> У App Router Server Component — це дефолт.
        Виклик <code>headers()</code> автоматично переводить маршрут у{' '}
        <em>dynamic rendering</em> (аналог <code>getServerSideProps</code>),
        тому дані оновлюються при кожному запиті, а не кешуються.
      </div>
    </main>
  );
}
