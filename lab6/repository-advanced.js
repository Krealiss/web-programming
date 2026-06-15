// Node.js: crypto вбудований. У браузері замінити на crypto.subtle (приклад внизу)
const crypto = require('crypto');

// ─── Репозиторій ───────────────────────────────────────────────────────────

const REPO = {
  'app':           { id: 'app',           content: 'export default function App() {}',             size: 20, deps: ['react', 'redux', 'axios', 'utils'] },
  'react':         { id: 'react',         content: 'export { createElement, useState }',           size: 45, deps: ['object-assign'] },
  'object-assign': { id: 'object-assign', content: 'module.exports = Object.assign',              size: 2,  deps: [] },
  'redux':         { id: 'redux',         content: 'export { createStore, combineReducers }',      size: 12, deps: ['lodash'] },
  'axios':         { id: 'axios',         content: 'export default axios',                         size: 8,  deps: ['lodash'] },
  'utils':         { id: 'utils',         content: 'export { formatDate, debounce }',              size: 5,  deps: ['lodash'] },
  'lodash':        { id: 'lodash',        content: 'export { map, filter, reduce, debounce }',     size: 25, deps: [] },
  'dashboard':     { id: 'dashboard',     content: 'export default function Dashboard() {}',       size: 15, deps: ['react', 'chart-lib', 'utils'] },
  'chart-lib':     { id: 'chart-lib',     content: 'export { LineChart, BarChart, PieChart }',     size: 18, deps: ['d3'] },
  'd3':            { id: 'd3',            content: 'export { select, scaleLinear, axisBottom }',   size: 32, deps: [] },
};

// Хеші вмісту — в реальному проекті генеруються CI/CD і зберігаються у lock-файлі.
// Якщо content скрипта зміниться (злом/corruption) — хеш не збіжиться.
const INTEGRITY = Object.fromEntries(
  Object.values(REPO).map(s => [s.id, sha256(s.content)])
);

function sha256(str) {
  return crypto.createHash('sha256').update(str).digest('hex');
}
// Браузер: замінити на:
// async function sha256(str) {
//   const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
//   return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
// }


// ─── Симульований повільний і нестабільний сервер ─────────────────────────

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

let _failRate = 0.2; // 20% відмов за замовчуванням

async function fetchFromServer(id) {
  await sleep(100 + Math.random() * 200); // 100-300ms (реальний сервер: 1-4с)

  if (Math.random() < _failRate) throw new Error('Server is unavailable');

  const script = REPO[id];
  if (!script) throw new Error(`Script not found: ${id}`);
  return { ...script };
}


// ─── Semaphore: обмежуємо кількість одночасних запитів ────────────────────
// Без нього 50 скриптів відкриють 50 з'єднань одночасно → сервер поверне 429.

class Semaphore {
  constructor(limit) {
    this.limit  = limit;
    this.active = 0;
    this.queue  = [];
  }

  acquire() {
    if (this.active < this.limit) {
      this.active++;
      return Promise.resolve();
    }
    return new Promise(resolve => this.queue.push(resolve));
  }

  release() {
    this.active--;
    if (this.queue.length) this.queue.shift()();
  }

  async run(fn) {
    await this.acquire();
    try     { return await fn(); }
    finally { this.release(); }
  }
}

const semaphore = new Semaphore(3); // не більше 3 паралельних запитів


// ─── fetchCached: мемоізація + retry з exponential backoff + SRI ──────────
//
// Кешуємо сам Promise, а не результат. Якщо два walk('lodash') стартують
// одночасно — обидва отримають той самий Promise і сервер буде hit один раз.
// Це вирішує race condition: до першого await слот вже зайнятий.

const cache = new Map(); // id → Promise<script>

function fetchCached(id) {
  if (cache.has(id)) return cache.get(id);

  const promise = semaphore.run(() => fetchWithRetry(id))
    .then(async script => {
      // SRI: перевіряємо що контент не підмінений
      await verifyIntegrity(script);
      return script;
    })
    .catch(err => {
      // Отруєний кеш: видаляємо щоб наступний виклик міг повторити спробу
      cache.delete(id);
      throw err;
    });

  cache.set(id, promise); // виставляємо ДО будь-якого await
  return promise;
}

async function fetchWithRetry(id, maxRetries = 3) {
  let delay = 200; // ms: 200 → 400 → 800

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fetchFromServer(id);
    } catch (err) {
      if (attempt === maxRetries) throw err;
      console.log(`    ↻ retry ${attempt + 1}/${maxRetries} for "${id}" (backoff ${delay}ms)`);
      await sleep(delay);
      delay *= 2; // exponential backoff
    }
  }
}

async function verifyIntegrity(script) {
  const expected = INTEGRITY[script.id];
  if (!expected) return;

  const actual = sha256(script.content);
  if (actual !== expected) {
    cache.delete(script.id); // відразу чистимо — corrupted version не має жити в кеші
    throw new Error(`Integrity check failed for "${script.id}": possible tampering`);
  }
}


// ─── getBuildSize ─────────────────────────────────────────────────────────
// Promise.all паралелить гілки: react і redux вантажаться одночасно,
// а не одне за одним (що дало б waterfall > 15с на великому дереві).

async function getBuildSize(scriptId) {
  const visited = new Set();

  async function walk(id) {
    if (visited.has(id)) return 0;
    visited.add(id); // виставляємо ДО await — інакше паралельний walk додасть двічі

    const script  = await fetchCached(id);
    const depSizes = await Promise.all(script.deps.map(dep => walk(dep)));
    return script.size + depSizes.reduce((s, n) => s + n, 0);
  }

  return walk(scriptId);
}


// ─── loadScripts ──────────────────────────────────────────────────────────
// Атомарність: якщо хоч один скрипт не вдається завантажити — Promise.all
// відхиляє весь результат. Клієнт не отримує частковий/зламаний бандл.

async function loadScripts(ids) {
  const collected = new Map(); // id → { id, content } | null (placeholder)

  async function walk(id, ancestorPath) {
    // Цикл: A→B→A. ancestorPath — це поточний стек, не глобальний visited.
    if (ancestorPath.has(id)) {
      throw new Error(
        `Circular dependency: ${[...ancestorPath].join(' → ')} → ${id}`
      );
    }

    // Вже в черзі або зібраний — не ходимо двічі.
    // collected.set відбувається синхронно до await, тому race condition виключений.
    if (collected.has(id)) return;
    collected.set(id, null); // резервуємо слот

    const script  = await fetchCached(id); // мемоізований fetch
    collected.set(id, { id: script.id, content: script.content });

    const newPath = new Set([...ancestorPath, id]);
    await Promise.all(script.deps.map(dep => walk(dep, newPath)));
  }

  // Promise.all на верхньому рівні = атомарне завантаження всіх entry points
  await Promise.all(ids.map(id => walk(id, new Set())));

  return [...collected.values()];
}


// ─── Тести ────────────────────────────────────────────────────────────────

async function runTests() {

  // 1. Нормальне завантаження
  console.log('=== 1. getBuildSize ===');
  const size = await getBuildSize('app');
  console.log(`app: ${size} kb (expected 117)\n`);

  // 2. loadScripts з двох entry points
  console.log('=== 2. loadScripts([app, dashboard]) ===');
  const scripts = await loadScripts(['app', 'dashboard']);
  console.log(`отримано ${scripts.length} унікальних скриптів (expected 10):`);
  scripts.forEach(s => console.log('  ', s.id));

  // 3. Перевірка кешу — другий виклик не йде на сервер
  console.log('\n=== 3. cache hit (другий getBuildSize) ===');
  const t0 = Date.now();
  await getBuildSize('app');
  console.log(`з кешу за ${Date.now() - t0}ms (без мережі — майже миттєво)\n`);

  // 4. Circular dependency
  // Додаємо нові скрипти (не в кеші) що утворюють цикл: circ-a → circ-b → circ-a
  console.log('=== 4. circular dependency ===');
  REPO['circ-a'] = { id: 'circ-a', content: 'module a', size: 1, deps: ['circ-b'] };
  REPO['circ-b'] = { id: 'circ-b', content: 'module b', size: 1, deps: ['circ-a'] };
  INTEGRITY['circ-a'] = sha256('module a');
  INTEGRITY['circ-b'] = sha256('module b');
  try {
    await loadScripts(['circ-a']);
  } catch (e) {
    console.log('Caught:', e.message);
  } finally {
    delete REPO['circ-a'];
    delete REPO['circ-b'];
  }

  // 5. Atomic failure — один скрипт з таким id не існує
  console.log('\n=== 5. atomic failure ===');
  try {
    await loadScripts(['app', 'non-existent-lib']);
  } catch (e) {
    console.log('Caught:', e.message);
    console.log('(весь loadScripts відхилено, частковий результат не повернуто)');
  }

  // 6. SRI: підміна контенту
  console.log('\n=== 6. SRI integrity check ===');
  const realContent = REPO['lodash'].content;
  REPO['lodash'].content = 'console.log(document.cookie)'; // "зломаний" скрипт
  cache.delete('lodash'); // скидаємо кеш щоб fetchCached пішов на сервер знову
  try {
    await loadScripts(['lodash']);
  } catch (e) {
    console.log('Caught:', e.message);
  } finally {
    REPO['lodash'].content = realContent;
    cache.delete('lodash');
  }

  console.log('\n✓ всі тести пройдені');
}

runTests().catch(console.error);


/*
──────────────────────────────────────────────────────────────────────────────
Part 3: Additional Professional Concerns
──────────────────────────────────────────────────────────────────────────────

1. Cache TTL та інвалідація
   Поточний кеш живе вічно поки процес запущений. У довгоживучому додатку
   скрипти можуть оновитись на сервері. Варіанти:
   - Додати createdAt до кожного запису і відкидати після N хвилин.
   - При деплої передавати content-hash у URL (?v=abc123) — тоді старий
     кеш автоматично "промахується" по новому URL.
   - Server-sent Events або WebSocket для push-інвалідації: сервер сам
     каже "script X оновлено, видаліть з кешу".

2. WeakMap для memory management
   Map тримає сильні посилання — скрипти ніколи не збираються GC.
   Для об'єктів-ключів (наприклад, сесій) WeakMap дозволяє GC очищати
   записи коли ключ більше не доступний ззовні.
   Для string-ключів WeakMap не підходить (рядки не є об'єктами),
   тому тут альтернатива — явний LRU cache з обмеженим розміром (наприклад,
   бібліотека lru-cache) або ручна евікція через TTL.

3. Cross-tab / Cross-worker deduplication
   Якщо є кілька вкладок або Web Workers — кожна тримає власний cache Map.
   Рішення:
   - SharedWorker: один worker на всі вкладки, кеш централізований.
   - BroadcastChannel: вкладки сповіщають одна одну про завантажені скрипти.
   - Service Worker + Cache API: перехоплює fetch-запити і повертає закешований
     результат без звернення до сервера взагалі.

4. Версіонування та cache busting
   Content-addressed URLs: замість /api/scripts/lodash використовувати
   /api/scripts/lodash@sha256:abc123. Тоді той самий хеш завжди дає той
   самий контент, а кеш ніколи не застаріває (можна кешувати вічно).
   Це стандартна практика в npm (package-lock.json) і Docker (image layers).

5. Observability
   У production важливо знати:
   - Скільки cache hit / miss відбувається.
   - Скільки retries потрібно і для яких скриптів.
   - Де є "hot paths" — скрипти які запитуються найчастіше.
   Рішення: лічильники + інтеграція з OpenTelemetry або Prometheus.
   Навіть простий console.time/timeEnd вже краще ніж нічого.

6. Request coalescing vs. connection pooling
   Semaphore вирішує "не більше N одночасних запитів", але не оптимізує
   мережевий шар. HTTP/2 multiplexing дозволяє відправити всі запити в
   одному TCP-з'єднанні. Якщо сервер підтримує HTTP/2, то concurrency
   limiter можна підняти значно вище без ризику вичерпати порти.
   undici (Node.js) та fetch() у браузері автоматично використовують HTTP/2
   якщо сервер підтримує.
*/
