import React from 'react';
import PropTypes from 'prop-types';

const Badge = ({ variant = 'default', children, className = '' }) => {
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold';
  
  const variantClasses = {
    default: 'bg-slate-900 text-white',
    secondary: 'bg-slate-100 text-slate-900',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
    active: 'border border-slate-200 bg-white text-slate-900',
    inactive: 'bg-slate-100 text-slate-600'
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
};

Badge.propTypes = {
  variant: PropTypes.oneOf(['default', 'secondary', 'success', 'warning', 'danger', 'active', 'inactive']),
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

export default Badge;