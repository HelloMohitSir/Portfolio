import React from 'react';

function Badge({ children, variant = 'primary', size = 'medium', className = '' }) {
  const variants = {
    primary: 'badge-primary',
    secondary: 'badge-secondary',
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
    info: 'badge-info',
  };

  const sizes = {
    small: 'badge-sm',
    medium: 'badge-md',
    large: 'badge-lg',
  };

  return (
    <span className={`badge ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
}

export default Badge;
