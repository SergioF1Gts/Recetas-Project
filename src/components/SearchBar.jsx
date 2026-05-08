import React, { useState } from 'react';
import { Search } from 'lucide-react';
import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Busca una receta (ej. Chicken, Pasta)..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">
        <Search size={20} />
      </button>
    </form>
  );
};

export default SearchBar;
