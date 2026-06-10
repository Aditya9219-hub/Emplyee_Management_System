import React from 'react';

const FooterComponent = () => {
  return (
    <footer className="footer bg-dark text-white text-center py-3">
      <p className="mb-0">
        © {new Date().getFullYear()} Employee Management System
      </p>
    </footer>
  );
};

export default FooterComponent;