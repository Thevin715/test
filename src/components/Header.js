import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem('adminToken');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/search?q=${encodeURIComponent(search)}`);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">
          <i className="fas fa-utensils"></i> FlavorCritic
        </Link>
        <form onSubmit={handleSubmit} className="search-bar">
          <input
            type="text"
            placeholder="Search restaurants or dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn-search">Search</button>
        </form>
        <div className="nav-links">
          <Link to="/">Home</Link>
          {isAdmin ? (
            <Link to="/admin/dashboard">Admin Panel</Link>
          ) : (
            <Link to="/admin/login">Admin Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;