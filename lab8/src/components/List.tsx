import type { ReactNode } from 'react';

interface ListProps<T extends { id: string | number }> {
  items:        T[];
  renderItem:   (item: T) => ReactNode;
  emptyMessage?: string;
}

// Task 3: Generic component
// <T extends { id: ... }> — не JSX-тег, бо є extends; TypeScript не плутає
export default function List<T extends { id: string | number }>({
  items,
  renderItem,
  emptyMessage = 'No items found',
}: ListProps<T>) {
  if (items.length === 0) {
    return <p className="empty">{emptyMessage}</p>;
  }

  return (
    <ul className="task-list">
      {items.map(item => (
        <li key={item.id} className="task-list__item">
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}
