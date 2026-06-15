'use client';

// Task 3: 'use client' означає що цей компонент завантажується і виконується у браузері.
// До завантаження JS кнопка рендериться (видима з SSR), але не реагує на кліки.
// Це і є hydration — React "оживляє" серверний HTML, підключаючи обробники подій.
//
// СПОСТЕРЕЖЕННЯ — що буде якщо прибрати 'use client' і написати:
//   const saved = localStorage.getItem('cart');
// Відповідь: Next.js кине помилку під час SSR:
//   ReferenceError: localStorage is not defined
// Тому що Node.js (де рендериться сервер) не має об'єкта window/localStorage.
// Рішення: або 'use client', або перевірка typeof window !== 'undefined' всередині useEffect.

import { useState } from 'react';

export default function StockCounter({ initialStock = 0, productId }) {
  const [stock, setStock] = useState(initialStock);
  const [cart,  setCart]  = useState(0);

  const handleAdd = () => {
    if (stock <= 0) return;
    setStock(s => s - 1);
    setCart(c => c + 1);
  };

  const isLow = stock <= 5;

  return (
    <div className="stock-box">
      <h2>Наявність</h2>
      <p className={`stock-level ${isLow ? 'low' : 'ok'}`}>
        {stock > 0 ? `${stock} шт.` : 'Немає в наявності'}
      </p>
      {isLow && stock > 0 && (
        <p style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 4 }}>
          ⚠️ Залишилось мало!
        </p>
      )}
      {cart > 0 && (
        <p style={{ color: 'var(--success)', fontSize: 13 }}>
          🛒 У кошику: {cart} шт.
        </p>
      )}
      <button
        className="btn"
        onClick={handleAdd}
        disabled={stock === 0}
      >
        {stock > 0 ? 'Додати до кошика' : 'Немає в наявності'}
      </button>
    </div>
  );
}
