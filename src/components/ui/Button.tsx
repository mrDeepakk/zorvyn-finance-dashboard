import React from 'react';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button: React.FC<Props> = ({ children, className = '', ...rest }) => (
  <button {...rest} className={`px-4 py-2 rounded-md bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-md ${className}`}>
    {children}
  </button>
);

export default Button;
