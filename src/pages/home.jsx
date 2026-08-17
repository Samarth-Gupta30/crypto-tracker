import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext'; // Adjust path case sensitivity if needed

export default function Home() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  // 1. Mock Data: Global market metrics for the ticker bar
  const globalStats = [
    { label: '🌐 TOTAL MARKET CAP', value: '$2.42T', change: '+1.8%' },
    { label: '⛽ ETH GAS LAYER', value: '14 Gwei', change: 'Normal' },
    { label: '📊 BTC DOMINANCE', value: '54.2%', change: '+0.4%' },
    { label: '🔥 ACTIVE TOKEN PIPELINES', value: '14,204', change: 'Live' }
  ];

  // 2. Mock Data: Top gainers/losers highlighting market direction
  const trendingGainers = [
    { name: 'Solana', symbol: 'sol', price: 142.50, change: '+12.4%', icon: '🟢' },
    { name: 'Avalanche', symbol: 'avax', price: 34.12, change: '+8.1%', icon: '🔺' },
    { name: 'Chainlink', symbol: 'link', price: 18.90, change: '+6.5%', icon: '🔷' },
  ];

  const trendingLosers = [
    { name: 'Ripple', symbol: 'xrp', price: 0.54, change: '-6.2%', icon: '🔴' },
    { name: 'Cardano', symbol: 'ada', price: 0.45, change: '-4.8%', icon: '🔻' },
    { name: 'Polkadot', symbol: 'dot', price: 6.15, change: '-3.9%', icon: '⚪' },
  ];

  // 3. Mock Data: Ecosystem educational & breaking news updates
  const articles = [
    {
      id: 1,
      source: 'COINJOURNAL',
      time: '12 mins ago',
      title: 'Bitcoin maintains strong baseline consolidation pattern above structural support lines.',
      desc: 'Institutional capital inflows and wallet address trends indicate long-term volume accumulation markers accelerating moving into third-quarter financial updates.'
    },
    {
      id: 2,
      source: 'BLOCKSCALE',
      time: '2 hours ago',
      title: 'Layer-2 scaling protocols register record low network confirmation gas costs.',
      desc: 'Recent structural network adjustments optimization loops trigger massive developer transaction spikes across major decentralized app execution sandboxes.'
    },
    {
      id: 3,
      source: 'TELEMETRY NETWORK',
      time: '5 hours ago',
      title: 'Global regulatory compliance frame blueprints clear paths for automated liquidity indexes.',
      desc: 'Central accounting infrastructure systems outline clear standardization paths for managing cross-border financial asset tokens securely.'
    }
  ];

  return (
    <div className={`w-full min-h-screen pb-16 transition-colors duration-300 ${
      isDark ? 'bg-[#0b0e11] text-[#eaecef]' : 'bg-gray-50 text-gray-900'
    }`}>
      
      {/* ── SECTION 1: GLOBAL DATA HORIZONTAL MARQUEE TICKER ── */}
      <div className={`w-full py-3 overflow-hidden border-b whitespace-nowrap font-mono text-xs ${
        isDark ? 'bg-[#181a20] border-[#2b3139]' : 'bg-white border-gray-200 shadow-sm'
      }`}>
        <div className="inline-block animate-marquee space-x-12 px-6 text-[#848e9c]">
          {globalStats.map((stat, i) => (
            <span key={i} className="inline-inline-block">
              {stat.label}: <strong className={`ml-1 font-bold ${
                stat.change.startsWith('+') ? 'text-[#0ecb81]' : isDark ? 'text-[#eaecef]' : 'text-gray-800'
              }`}>{stat.value} ({stat.change})</strong>
            </span>
          ))}
          {/* Duplicate loop items to create an endless smooth animation line */}
          {globalStats.map((stat, i) => (
            <span key={`dup-${i}`} className="inline-inline-block">
              {stat.label}: <strong className={`ml-1 font-bold ${
                stat.change.startsWith('+') ? 'text-[#0ecb81]' : isDark ? 'text-[#eaecef]' : 'text-gray-800'
              }`}>{stat.value} ({stat.change})</strong>
            </span>
          ))}
        </div>
      </div>

      {/* Main Structural Framework Layout Container */}
      <div className="max-w-6xl mx-auto px-6 mt-8 space-y-10">
        
        {/* ── SECTION 2: APP HERO BRanding BANNER HEADER ── */}
        <header className="space-y-2 border-l-4 border-[#0ecb81] pl-4 py-1">
          <h1 className="text-3xl font-black tracking-wider uppercase">
            Crypto<span className="text-[#0ecb81]">Track</span> Base
          </h1>
          <p className={`text-sm max-w-xl font-medium ${isDark ? 'text-[#848e9c]' : 'text-gray-500'}`}>
            Real-time visual data telemetry streams tracking digital market valuations, blockchain transaction indices, and global ecosystem flows.
          </p>
        </header>

        {/* ── SECTION 3: VOLATILITY PERFORMANCE MATRIX TWIN GRIDS ── */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Top Growth Gainers Panel Block */}
          <div className={`p-6 rounded-2xl border ${
            isDark ? 'bg-[#181a20] border-[#2b3139]' : 'bg-white border-gray-200 shadow-sm'
          }`}>
            <h3 className="font-bold text-xs font-mono tracking-widest text-[#0ecb81] uppercase mb-4 flex items-center gap-2">
              <span>🚀</span> High Velocity Gainers (24h)
            </h3>
            <div className="space-y-3">
              {trendingGainers.map((coin, index) => (
                <div key={index} className={`flex justify-between items-center p-3 rounded-xl border transition-all ${
                  isDark ? 'bg-[#0b0e11] border-transparent hover:border-[#2b3139]' : 'bg-gray-50 border-gray-100 hover:border-gray-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{coin.icon}</span>
                    <div>
                      <span className="font-bold block text-sm">{coin.name}</span>
                      <span className="text-xs uppercase font-mono text-gray-400">{coin.symbol}</span>
                    </div>
                  </div>
                  <div className="text-right font-mono text-sm">
                    <div className="font-bold">${coin.price.toFixed(2)}</div>
                    <div className="text-[#0ecb81] font-semibold">{coin.change}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Losses Volatility Drops Panel Block */}
          <div className={`p-6 rounded-2xl border ${
            isDark ? 'bg-[#181a20] border-[#2b3139]' : 'bg-white border-gray-200 shadow-sm'
          }`}>
            <h3 className="font-bold text-xs font-mono tracking-widest text-[#f6465d] uppercase mb-4 flex items-center gap-2">
              <span>🩸</span> Downward Price Slippage (24h)
            </h3>
            <div className="space-y-3">
              {trendingLosers.map((coin, index) => (
                <div key={index} className={`flex justify-between items-center p-3 rounded-xl border transition-all ${
                  isDark ? 'bg-[#0b0e11] border-transparent hover:border-[#2b3139]' : 'bg-gray-50 border-gray-100 hover:border-gray-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{coin.icon}</span>
                    <div>
                      <span className="font-bold block text-sm">{coin.name}</span>
                      <span className="text-xs uppercase font-mono text-gray-400">{coin.symbol}</span>
                    </div>
                  </div>
                  <div className="text-right font-mono text-sm">
                    <div className="font-bold">${coin.price.toFixed(2)}</div>
                    <div className="text-[#f6465d] font-semibold">{coin.change}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* ── SECTION 4: NETWORK NEWS FEED STREAM BROADCST ARCHITECTURE ── */}
        <section className="space-y-4">
          <h3 className="font-bold text-sm font-mono tracking-widest uppercase flex items-center gap-2">
            <span>⚡</span> Ecosystem Telemetry Stream
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {articles.map((news) => (
              <article 
                key={news.id} 
                className={`p-5 rounded-2xl border transition-all hover:scale-[1.005] cursor-pointer ${
                  isDark 
                    ? 'bg-[#181a20] border-[#2b3139] hover:bg-[#22252c]' 
                    : 'bg-white border-gray-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400 mb-2">
                  <span className="text-[#0ecb81] font-bold tracking-wider">{news.source}</span>
                  <span>•</span>
                  <span>{news.time}</span>
                </div>
                <h4 className="font-bold text-base mb-2 tracking-tight group-hover:text-[#0ecb81]">
                  {news.title}
                </h4>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-[#848e9c]' : 'text-gray-600'}`}>
                  {news.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
} 