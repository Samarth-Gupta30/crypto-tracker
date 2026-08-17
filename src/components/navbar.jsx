import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <nav className={`px-6 py-4 flex justify-between items-center border-b transition-colors duration-300 ${
      isDark ? 'bg-[#181a20] border-[#2b3139]' : 'bg-white border-gray-200 shadow-sm'
    }`}>
      <Link to="/" className="flex items-center gap-2 select-none cursor-pointer">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="10" width="3" height="10" rx="1" fill="#848e9c" />
          <rect x="10" y="4" width="3" height="16" rx="1" fill={isDark ? '#eaecef' : '#1f2937'} />
          <rect x="17" y="13" width="3" height="7" rx="1" fill="#0ecb81" />
        </svg>
        <span className={`font-semibold tracking-[0.15em] text-md uppercase ${isDark ? 'text-[#eaecef]' : 'text-gray-800'}`}>
          Crypto<span className="text-[#0ecb81]">Track</span>
        </span>
      </Link>

      <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
        <Link to="/" className={`hover:text-[#0ecb81] transition-colors ${isDark ? 'text-[#848e9c]' : 'text-gray-600'}`}>Home</Link>
        <Link to="/dashboard" className={`hover:text-[#0ecb81] transition-colors ${isDark ? 'text-[#848e9c]' : 'text-gray-600'}`}>Dashboard</Link>
        <Link to="/market" className={`hover:text-[#0ecb81] transition-colors ${isDark ? 'text-[#848e9c]' : 'text-gray-600'}`}>Market Tools</Link>
        <Link to="/profile" className={`hover:text-[#0ecb81] transition-colors ${isDark ? 'text-[#848e9c]' : 'text-gray-600'}`}>Profile</Link>
      </div>

      <button 
        onClick={toggleTheme}
        className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-all cursor-pointer ${
          isDark 
            ? 'bg-[#0b0e11] border-[#2b3139] text-[#eaecef] hover:bg-gray-800' 
            : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
        }`}
      >
        {isDark ? '☀️ LIGHT VIEW' : '🌙 DARK VIEW'}
      </button>
    </nav>
  );
}
