import React from 'react';



const Container: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <main className="flex-1 bg-[var(--bg)] min-h-full text-gray-200 py-6">
    <div className="container-max px-4 sm:px-6 lg:px-8">{children}</div>
  </main>
);

export default Container;
