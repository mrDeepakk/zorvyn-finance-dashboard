import React from 'react';

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = props => (
  <input {...props} className={`w-full px-3 py-2 rounded-md bg-[#0e1724] border border-[#1f2a3a] text-sm ${props.className || ''}`} />
);

export default Input;
