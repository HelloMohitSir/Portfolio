import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';
import HamburgerMenu from './HamburgerMenu';
import MobileNav from './MobileNav';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
  ];

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="header-content">
        <Logo />
        <nav className="desktop-nav">
          <ul className="nav-links">
            {navItems.map(item => (
              <li key={item.path}>
                <NavLink to={item.path} className={({ isActive }) => isActive ? 'active' : ''}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to="/contact" className="nav-cta">
                <i className="fas fa-paper-plane"></i> Hire Me
              </Link>
            </li>
          </ul>
        </nav>
        <div className="header-actions">
          <SearchBar />
          <ThemeToggle />
          <HamburgerMenu isOpen={mobileOpen} toggle={() => setMobileOpen(!mobileOpen)} />
        </div>
      </div>
      <MobileNav isOpen={mobileOpen} toggle={() => setMobileOpen(false)} />
    </header>
  );
}

export default Header;
