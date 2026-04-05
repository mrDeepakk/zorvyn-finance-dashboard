import React from 'react';

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`card-base p-4 rounded-2xl ${className}`}>
    {children}
  </div>
);

export default Card;
