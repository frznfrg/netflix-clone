import React, { useState, useEffect } from 'react';
import { Search, Bell, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onSearch }) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-4">
        <div className="flex items-center space-x-8">
          <h1
            onClick={() => navigate('/')}
            className="text-[#E50914] font-bold text-3xl cursor-pointer tracking-tight"
          >
            NETFLIX
          </h1>
          <div className="hidden md:flex space-x-6">
            <a
              href="#"
              className="text-white hover:text-gray-300 transition-colors text-sm"
            >
              Home
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-300 transition-colors text-sm"
            >
              TV Shows
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-300 transition-colors text-sm"
            >
              Movies
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-300 transition-colors text-sm"
            >
              New & Popular
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-300 transition-colors text-sm"
            >
              My List
            </a>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="relative">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Titles, people, genres"
                  className="bg-black/70 border border-white text-white px-4 py-1 w-60 focus:outline-none focus:ring-1 focus:ring-white transition-all"
                  autoFocus
                  onBlur={() => {
                    if (!searchQuery) {
                      setTimeout(() => setSearchOpen(false), 200);
                    }
                  }}
                />
                <Search
                  className="text-white ml-2 cursor-pointer hover:text-gray-300 transition-colors"
                  size={20}
                  onClick={() => setSearchOpen(!searchOpen)}
                />
              </form>
            ) : (
              <Search
                className="text-white cursor-pointer hover:text-gray-300 transition-colors"
                size={20}
                onClick={() => setSearchOpen(true)}
              />
            )}
          </div>
          <Bell
            className="text-white cursor-pointer hover:text-gray-300 transition-colors"
            size={20}
          />
          <div className="flex items-center space-x-2 cursor-pointer group">
            <div className="w-8 h-8 bg-[#E50914] rounded flex items-center justify-center group-hover:ring-2 group-hover:ring-white transition-all">
              <User size={20} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
