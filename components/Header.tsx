
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-base-200 shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4">
        <h1 className="text-2xl font-bold text-white tracking-wider">
          TSR <span className="text-brand-primary">/ Thakin Sales Reporting</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
