import React from 'react';

function HamburgerMenu({ isOpen, toggle }) {
  return (
    <button
      className={`hamburger ${isOpen ? 'active' : ''}`}
      onClick={toggle}
      aria-label="Toggle menu"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
  );
}

export default HamburgerMenu;
