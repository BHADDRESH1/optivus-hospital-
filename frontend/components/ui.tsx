import React from 'react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className = '', ...rest }) => (
  <button {...rest} className={`inline-flex items-center justify-center rounded-md bg-blue-600 text-white px-4 py-2 ${className}`}>
    {children}
  </button>
);

export default Button;
