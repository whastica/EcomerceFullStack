import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearchSubmit?: () => void;
}

export function SearchBar({ onSearchSubmit }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    if (query.trim()) {
      navigate(`/catalog?q=${encodeURIComponent(query.trim())}`);
      onSearchSubmit?.();
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full items-center bg-transparent rounded-md px-2 py-1"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar productos..."
        className="w-full min-w-0 bg-transparent text-white placeholder-gray-400 focus:outline-none px-2"
      />
      <button type="submit" className="text-brand hover:text-brand-light flex-shrink-0">
        <Search className="w-5 h-5" />
      </button>
    </form>
  );
}
