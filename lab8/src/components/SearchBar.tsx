import type { ChangeEvent } from 'react';

interface SearchBarProps {
  value:    string;
  onChange: (query: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="search-bar">
      <span className="search-bar__icon">🔍</span>
      <input
        type="search"
        value={value}
        onChange={handleChange}
        placeholder="Search tasks by title..."
        className="search-bar__input"
      />
    </div>
  );
}
