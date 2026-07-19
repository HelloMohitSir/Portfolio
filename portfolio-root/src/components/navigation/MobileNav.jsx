import React from 'react';
import { NavLink } from 'react-router-dom';

function MobileNav({ isOpen, toggle }) {
  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/services', label: 'Services' },
    { path: '/experience', label: 'Experience' },
    { path: '/education', label: 'Education' },
    { path: '/projects', label: 'Projects' },
    { path: '/testimonials', label: 'Testimonials' },
    { path: '/blog', label: 'Blog' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`mobile-nav ${isOpen ? 'open' : ''}`}>
      <ul>
        {navItems.map(item => (
          <li key={item.path}>
            <NavLink to={item.path} onClick={toggle}>
              {item.label}
            </NavLink>
          </li>
        ))}
        <li>
          <NavLink to="/contact" className="mobile-cta" onClick={toggle}>
            <i className="fas fa-paper-plane"></i> Hire Me
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default MobileNav;
