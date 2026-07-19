import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function MegaMenu({ trigger, items }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mega-menu-wrapper" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button className="mega-menu-trigger">
        {trigger}
        <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'}`}></i>
      </button>
      {isOpen && (
        <div className="mega-menu">
          <div className="mega-menu-grid">
            {items.map((column, index) => (
              <div key={index} className="mega-menu-column">
                <h4>{column.title}</h4>
                <ul>
                  {column.items.map(item => (
                    <li key={item.path}>
                      <Link to={item.path}>
                        {item.icon && <i className={item.icon}></i>}
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MegaMenu;
