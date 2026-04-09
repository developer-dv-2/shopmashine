import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export function SearchBar({ onSearch, placeholder }: SearchBarProps) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex-1 max-w-2xl mx-8">
      <Input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder || "Поиск оборудования..."}
        className="pl-10 pr-4"
        data-testid="search-input"
      />
      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
    </form>
  );
}
