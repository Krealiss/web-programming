// default props: current='all' якщо батько нічого не передав
export default function TaskFilter({ current = 'all', onChange = () => {} }) {
  const FILTERS = [
    { key: 'all',       label: 'Всі'      },
    { key: 'active',    label: 'Активні'  },
    { key: 'completed', label: 'Виконані' },
  ];

  return (
    <div className="task-filter">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          className={`task-filter__btn${current === key ? ' active' : ''}`}
          onClick={() => onChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
