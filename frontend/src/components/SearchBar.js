import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleChange = (e) => {
        const value = e.target.value;
        setQuery(value);
        onSearch(value);
    };

    const handleClear = () => {
        setQuery('');
        onSearch('');
    };

    return (
        <div className="search-bar">
            <input 
                type="text" 
                placeholder="🔍 Search by name, SKU, or category..." 
                value={query}
                onChange={handleChange}
            />
            {query && (
                <button type="button" onClick={handleClear} style={{ background: '#aaa', padding: '10px 15px' }}>
                    ✖
                </button>
            )}
        </div>
    );
};

export default SearchBar;