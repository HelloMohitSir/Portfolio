import React from 'react';
import { Link } from 'react-router-dom';

function Logo() {
  return (
    <Link to="/" className="logo">
      <i className="fas fa-code"></i>
      <span>Mohit.</span>Sir
    </Link>
  );
}

export default Logo;
