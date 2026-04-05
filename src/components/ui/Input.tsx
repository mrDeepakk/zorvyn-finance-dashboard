import React from 'react';

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = props => (
  <input {...props} className={`w-full px-3 py-2 rounded-md input-glass text-sm ${props.className || ''}`} />
);

export default Input;
