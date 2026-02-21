import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wide hover:text-green-400">
          Latest News Outlet
        </Link>
        <div className="space-x-4">
          <Link to="/" className="hover:text-green-400">Home</Link>
          <Link to="/signup" className="hover:text-green-400">Register</Link>
          <Link to="/login" className="hover:text-green-400">Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;