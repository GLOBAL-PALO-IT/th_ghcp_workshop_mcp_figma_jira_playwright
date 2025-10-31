import React from 'react';
import PropTypes from 'prop-types';

const Button = ({ 
  variant = 'primary', 
  size = 'default', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-slate-900 text-slate-50 hover:bg-slate-800 focus:ring-slate-900',
    secondary: 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 focus:ring-slate-500',
    outline: 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 focus:ring-slate-500',
    ghost: 'hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-500'
  };

  const sizeClasses = {
    sm: 'h-8 px-3 text-xs rounded-md',
    default: 'h-10 px-4 py-2 text-sm rounded-md',
    lg: 'h-11 px-8 text-base rounded-md'
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'ghost']),
  size: PropTypes.oneOf(['sm', 'default', 'lg']),
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

export default Button;