import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Library, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar = () => {
  const { cart } = useApp();
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const GENRES = [
    { name: "ШУТЕРЫ", path: "Шутер" },
    { name: "ОТКРЫТЫЙ МИР", path: "Открытый мир" },
    { name: "КООПЕРАТИВЫ", path: "Кооперативы" },
    { name: "ХОРРОРЫ", path: "Хоррор" },
    { name: "ГОНКИ", path: "Гонки" },
    { name: "СТРАТЕГИИ", path: "Стратегия" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0b0e14]/90 backdrop-blur-xl border-b border-white/5 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* 1. ЛОГОТИП ( shrink-0 — чтобы не сжимался) */}
        <Link to="/" className={`text-2xl font-black tracking-tighter text-white italic shrink-0 transition-opacity ${isSearchOpen ? 'opacity-0 md:opacity-100' : 'opacity-100'}`}>
          NOVA<span className="text-blue-500">GAMES</span>
        </Link>
        
        {/* 2. ЦЕНТР: ЖАНРЫ (Скрываются при поиске) */}
        {!isSearchOpen && (
          <div className="hidden lg:flex items-center gap-6 overflow-x-auto no-scrollbar px-4">
            {GENRES.map((genre) => (
              <Link 
                key={genre.path}
                to={`/genre/${genre.path}`} 
                className="text-[11px] font-bold text-gray-400 hover:text-white transition whitespace-nowrap tracking-widest"
              >
                {genre.name}
              </Link>
            ))}
          </div>
        )}

        {/* 3. ПРАВАЯ ЧАСТЬ: ПОИСК И ИКОНКИ */}
        <div className={`flex items-center gap-4 md:gap-6 transition-all ${isSearchOpen ? 'flex-1 justify-end' : ''}`}>
          
          {/* Динамическая форма поиска */}
          <form 
            onSubmit={handleSearch} 
            className={`relative flex items-center transition-all duration-300 ${isSearchOpen ? 'w-full md:w-[400px]' : 'w-8'}`}
          >
            <input
              type="text"
              autoFocus={isSearchOpen}
              placeholder="Поиск по названию..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white outline-none focus:border-blue-500 transition-all ${
                isSearchOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
              }`}
            />
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="absolute left-1.5 text-gray-400 hover:text-white transition-colors"
            >
              {isSearchOpen ? <X size={20} /> : <Search size={22} />}
            </button>
          </form>

          {/* Иконки */}
          <div className={`flex items-center gap-4 md:gap-6 ${isSearchOpen ? 'hidden sm:flex' : 'flex'}`}>
            <Link to="/wishlist" className="hover:text-white transition text-gray-400">
              <Heart size={20} />
            </Link>
            <Link to="/library" className="hover:text-white transition text-gray-400">
              <Library size={20} />
            </Link>
            <Link to="/cart" className="hover:text-white relative transition text-gray-400">
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};