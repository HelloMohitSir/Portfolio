import React, { useState } from 'react';

function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`search-bar ${isOpen ? 'active' : ''}`}>
      <button onClick={() => setIsOpen(!isOpen)} className="search-toggle">
        <i className="fas fa-search"></i>
      </button>
      {isOpen && (
        <div className="search-modal">
          <input
            type="text"
            placeholder="Search projects, blog posts..."
            className="search-input"
            autoFocus
          />
          <button onClick={() => setIsOpen(false)} className="search-close">
            <i className="fas fa-times"></i>
          </button>
          <div className="search-hint">
            <kbd>⌘</kbd> + <kbd>K</kbd> to search
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
