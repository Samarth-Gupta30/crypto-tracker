import React, { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext'; // Verify this relative path fits your folder tree

export default function Market() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  // Calculator Form State Management
  const [fiatAmount, setFiatAmount] = useState('1000');
  const [targetCoin, setTargetCoin] = useState('BTC');
  
  // Static conversion multi-tier index rates based on current market parameters
  const rates = { BTC: 64250, ETH: 3450, SOL: 142.5 };
  const calculatedOutput = (parseFloat(fiatAmount || 0) / rates[targetCoin]).toFixed(5);

  const gasMetrics = [
    { type: 'Standard (Low Cost)', limit: '10-12 Gwei', cost: '$0.45', duration: '~5 mins', status: 'Optimal' },
    { type: 'Priority (Instant Fee)', limit: '18-25 Gwei', cost: '$1.20', duration: '< 15 secs', status: 'Fast' }
  ];

  const whaleTransfers = [
    { id: 1, asset: 'BTC', scale: '1,420 BTC ($91.2M)', direction: 'Unknown Wallet ──> Binance Exchange', timestamp: '12m ago' },
    { id: 2, asset: 'ETH', scale: '12,500 ETH ($43.1M)', direction: 'Coinbase Wallet ──> Unknown DeFi Protocol', timestamp: '34m ago' }
  ];

  return (
    <div className={`min-h-screen p-10 transition-colors duration-300 ${
      isDark ? 'bg-[#0b0e11] text-[#eaecef]' : 'bg-gray-100 text-gray-900'
    }`}>
      <div className="max-w-6xl mx-auto">
        
        {/* Page Heading */}
        <h1 className={`text-4xl font-black tracking-tight uppercase mb-8 ${
          isDark ? 'text-[#eaecef]' : 'text-slate-800'
        }`}>
          Ecosystem Analysis Tools
        </h1>

        {/* Top Section Grid Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* ── CARD 1: FIAT-TO-CRYPTO INTERACTIVE CALCULATOR CONVERTER ── */}
          <div className={`rounded-3xl shadow-lg p-8 border transition-all ${
            isDark ? 'bg-[#181a20] border-[#2b3139]' : 'bg-white border-gray-200'
          }`}>
            <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-[#eaecef]' : 'text-slate-800'}`}>
              Asset Swaps Calculator
            </h3>
            
            <div className="space-y-5">
              <div>
                <label className={`block text-xs font-mono uppercase mb-2 ${isDark ? 'text-[#848e9c]' : 'text-gray-500'}`}>
                  Input Capital Liquidity (USD)
                </label>
                <input 
                  type="number" 
                  value={fiatAmount}
                  onChange={(e) => setFiatAmount(e.target.value)}
                  className={`w-full p-3 rounded-xl border font-mono text-sm focus:outline-none transition-colors ${
                    isDark 
                      ? 'bg-[#0b0e11] border-[#2b3139] text-white focus:border-[#0ecb81]' 
                      : 'bg-gray-50 border-gray-300 text-gray-800 focus:border-emerald-500'
                  }`}
                  placeholder="Enter custom cash total..."
                />
              </div>

              <div>
                <label className={`block text-xs font-mono uppercase mb-2 ${isDark ? 'text-[#848e9c]' : 'text-gray-500'}`}>
                  Target Conversion Tokens
                </label>
                <select 
                  value={targetCoin}
                  onChange={(e) => setTargetCoin(e.target.value)}
                  className={`w-full p-3 rounded-xl border text-sm font-medium focus:outline-none ${
                    isDark ? 'bg-[#0b0e11] border-[#2b3139] text-white' : 'bg-gray-50 border-gray-300 text-gray-800'
                  }`}
                >
                  <option value="BTC">Bitcoin (BTC)</option>
                  <option value="ETH">Ethereum (ETH)</option>
                  <option value="SOL">Solana (SOL)</option>
                </select>
              </div>

              {/* Live Computation Result Output Box Layout */}
              <div className={`p-5 rounded-2xl text-center font-mono transition-colors ${
                isDark ? 'bg-[#0b0e11]' : 'bg-gray-100'
              }`}>
                <span className={`text-xs block mb-1.5 ${isDark ? 'text-[#848e9c]' : 'text-gray-500'}`}>
                  Estimated Output Yield
                </span>
                <span className="text-2xl font-black text-[#0ecb81]">
                  {calculatedOutput} {targetCoin}
                </span>
              </div>
            </div>
          </div>

          {/* ── CARD 2: BLOCKCHAIN GAS INFRASTRUCTURE FEE TRACKER ── */}
          <div className={`rounded-3xl shadow-lg p-8 border transition-all ${
            isDark ? 'bg-[#181a20] border-[#2b3139]' : 'bg-white border-gray-200'
          }`}>
            <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-[#eaecef]' : 'text-slate-800'}`}>
              Pipeline Gas Metrics
            </h3>
            
            <div className="space-y-4">
              {gasMetrics.map((gas, index) => (
                <div key={index} className={`p-4 rounded-2xl border flex justify-between items-center transition-colors ${
                  isDark ? 'bg-[#0b0e11] border-[#2b3139]' : 'bg-gray-50 border-gray-100'
                }`}>
                  <div>
                    <span className={`font-bold block text-sm ${isDark ? 'text-[#eaecef]' : 'text-slate-800'}`}>
                      {gas.type}
                    </span>
                    <span className={`text-xs font-mono ${isDark ? 'text-[#848e9c]' : 'text-gray-500'}`}>
                      {gas.limit} • Confirms in {gas.duration}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-black text-[#0ecb81] font-mono block">
                      {gas.cost}
                    </span>
                    <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500 bg-opacity-10 text-[#0ecb81] font-bold uppercase">
                      {gas.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className={`mt-5 p-4 rounded-xl border text-xs leading-relaxed ${
              isDark 
                ? 'bg-amber-500 bg-opacity-5 border-amber-500 border-opacity-10 text-amber-500' 
                : 'bg-amber-50 bg-opacity-50 border-amber-200 text-amber-700'
            }`}>
              ⚠️ Pipeline fee parameters shift dynamically based on volume load processing spikes. Refresh display tables to reload estimates.
            </div>
          </div>

        </div>

        {/* ── SECTION 3: MOCK BLOCKCHAIN LEDGER LARGE TRANSACTION LOGS ── */}
        <div className={`mt-8 rounded-3xl shadow-lg p-8 border transition-all ${
          isDark ? 'bg-[#181a20] border-[#2b3139]' : 'bg-white border-gray-200'
        }`}>
          <h3 className={`text-xl font-bold mb-6 flex items-center gap-3.5 ${isDark ? 'text-[#eaecef]' : 'text-slate-800'}`}>
            Whale Ledger Log Updates 
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0ecb81] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0ecb81]"></span>
            </span>
          </h3>
          
          <div className="space-y-4">
            {whaleTransfers.map((log) => (
              <div key={log.id} className={`p-4 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center text-sm gap-3 font-mono border transition-colors ${
                isDark ? 'bg-[#0b0e11] border-transparent' : 'bg-gray-50 border-gray-100'
              }`}>
                <div className="space-y-1">
                  <span className={`text-[10px] px-2 py-0.5 rounded font-sans font-bold mr-2 uppercase ${
                    isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-200 text-gray-700'
                  }`}>
                    LARGE TX
                  </span>
                  <strong className={isDark ? 'text-[#eaecef]' : 'text-gray-900'}>
                    {log.scale}
                  </strong>
                  <p className={`text-xs mt-1 ${isDark ? 'text-[#848e9c]' : 'text-gray-500'}`}>
                    {log.direction}
                  </p>
                </div>
                <span className={`text-xs whitespace-nowrap self-end md:self-center ${isDark ? 'text-[#848e9c]' : 'text-gray-400'}`}>
                  {log.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
