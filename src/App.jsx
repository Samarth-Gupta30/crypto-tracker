import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeContext } from './context/ThemeContext';
import Navbar from './components/navbar';

import Home from './pages/home';
import Dashboard from './pages/dashboard';
import Market from './pages/market';
import Profile from './pages/profile';

export default function App() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <Router>
      <div className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-[#0b0e11]' : 'bg-gray-50'
      }`}>
        <Navbar />
        <main className="w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/market" element={<Market />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
