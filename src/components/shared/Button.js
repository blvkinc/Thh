import React from 'react';
import { Loader2 } from 'lucide-react';
import './Button.css';

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  onClick,
  type = 'button',
  className = '',
  ...props
}) => {
  const buttonClasses = [
    'btn',
    `btn-${variant}`,
    `btn-${size}`,
    fullWidth && 'btn-full-width',
    disabled && 'btn-disabled',
    loading && 'btn-loading',
    className
  ].filter(Boolean).join(' ');

  const handleClick = (e) => {
    if (!disabled && !loading && onClick) {
      onClick(e);
    }
  };

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={handleClick}
      {...props}
    >
      {loading && (
        <Loader2 size={16} className="btn-spinner" />
      )}
      
      {!loading && Icon && iconPosition === 'left' && (
        <Icon size={16} className="btn-icon btn-icon-left" />
      )}
      
      <span className="btn-text">{children}</span>
      
      {!loading && Icon && iconPosition === 'right' && (
        <Icon size={16} className="btn-icon btn-icon-right" />
      )}
    </button>
  );
};

export default Button;