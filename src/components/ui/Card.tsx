import React from 'react';

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-[#0c1220] p-4 rounded-2xl shadow-inner border border-[#182033] ${className}`}>
    {children}
  </div>
);

export default Card;
