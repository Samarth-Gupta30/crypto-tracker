import React, { useState, useContext, useEffect } from 'react';
import Search from '../components/search';
import axios from 'axios';
import { ThemeContext } from '../context/ThemeContext';
import { ResponsiveContainer, AreaChart, Area, YAxis, Tooltip } from 'recharts';
import CoinChart from '../components/CoinChart';

export default function Dashboard() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

const [searchQuery, setSearchQuery] = useState('');
const [loading, setLoading] = useState(false); 
const [cryptoData, setCryptoData] = useState([]);
const [showFilter, setShowFilter] = useState(false);
const [selectedFilter, setSelectedFilter] = useState("all"); 
const [activeCoinId, setActiveCoinId] = useState(null);



const fetchCryptoData = async () => {
   try{ const response = await axios.get(
        "https://api.coingecko.com/api/v3/coins/markets",
        {
            params: {
                vs_currency: "usd",
                order: "market_cap_desc",
                per_page: 10,
                page: 1,
                sparkline: true,
            },
        }
    );

   setCryptoData(response.data);
}
catch(error){
  console.log(error);}}


useEffect(() => {
    fetchCryptoData();
}, []);
console.log(cryptoData);

// Search Filter
const searchData = cryptoData.filter((coin) => {
  return (
    coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );
});

// Final Display Data
let displayData = [...searchData];

console.log(selectedFilter);

switch (selectedFilter) {
  case "gainers":
    displayData = displayData
      .filter((coin) => coin.price_change_percentage_24h > 0)
      .sort(
        (a, b) =>
          b.price_change_percentage_24h -
          a.price_change_percentage_24h
      );
    break;

  case "losers":
    displayData = displayData
      .filter((coin) => coin.price_change_percentage_24h < 0)
      .sort(
        (a, b) =>
          a.price_change_percentage_24h -
          b.price_change_percentage_24h
      );
    break;

  case "price":
    displayData = displayData.filter(
      (coin) => coin.current_price > 100
    );
    break;

  case "marketcap":
    displayData = displayData.filter(
      (coin) => coin.market_cap > 100000000000
    );
    break;

  default:
    break;
}



return (
  <div className="p-6">
  <Search
    query={searchQuery}
    setQuery={setSearchQuery}
    showFilter={showFilter}
    setShowFilter={setShowFilter}
    selectedFilter={selectedFilter}
    setSelectedFilter={setSelectedFilter}
/>

  <div className="overflow-x-auto mt-8">

    <table className="w-full border-collapse">

      {/* ================= TABLE HEADING ================= */}

      <thead className="bg-[#181a20] border-b border-[#2b3139] text-gray-200">

        <tr>

          <th className="p-4 text-left">#</th>

          <th className="p-4 text-left">Coin</th>

          <th className="p-4 text-right">Price</th>

          <th className="p-4 text-right">24h</th>

          <th className="p-4 text-right">Market Cap</th>

          <th className="p-4 text-right">Volume</th>

        </tr>

      </thead>
  {/* ================= TABLE BODY ================= */}

<tbody>
  {/* 1. IF LOADING IS TRUE: Show placeholder rows */}
  {loading ? (
    // This creates an array of 5 items to draw 5 loading placeholder rows
    [...Array(5)].map((_, index) => (
      <tr key={`loading-${index}`} className="border-b border-[#2b3139] animate-pulse">
        <td className="p-4 text-gray-600">...</td>
        <td className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2b3139] rounded-full"></div>
            <div className="space-y-2">
              <div className="h-4 bg-[#2b3139] w-24 rounded"></div>
              <div className="h-3 bg-[#2b3139] w-12 rounded"></div>
            </div>
          </div>
        </td>
        <td className="p-4 text-right"><div className="h-4 bg-[#2b3139] w-16 ml-auto rounded"></div></td>
        <td className="p-4 text-right"><div className="h-4 bg-[#2b3139] w-12 ml-auto rounded"></div></td>
        <td className="p-4 text-right"><div className="h-4 bg-[#2b3139] w-24 ml-auto rounded"></div></td>
        <td className="p-4 text-right"><div className="h-4 bg-[#2b3139] w-24 ml-auto rounded"></div></td>
      </tr>
    ))
  ) : (
    // 2. IF NOT LOADING: Map your real cryptocurrency rows
    displayData.map((coin, index) => (
      <React.Fragment key={coin.id}>
        
        <tr
          onClick={() => {
            setActiveCoinId(activeCoinId === coin.id ? null : coin.id);
          }}
          className="border-b border-[#2b3139] hover:bg-[#181a20] transition text-yellow-500 cursor-pointer"
        >
          <td className="p-4 text-gray-600">{index + 1}</td>
          <td className="p-4">
            <div className="flex items-center gap-3">
              <img src={coin.image} alt={coin.name} className="w-10 h-10" />
              <div>
                <p className="font-semibold text-white">{coin.name}</p>
                <p className="uppercase text-sm text-gray-400">{coin.symbol}</p>
              </div>
            </div>
          </td>
          <td className="p-4 text-right font-semibold">
            ${coin.current_price.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </td>
          <td className={`p-4 text-right font-semibold ${coin.price_change_percentage_24h > 0 ? "text-[#0ecb81]" : "text-[#f6465d]"}`}>
            {coin.price_change_percentage_24h.toFixed(2)}%
          </td>
          <td className="p-4 text-right">${coin.market_cap.toLocaleString()}</td>
          <td className="p-4 text-right">${coin.total_volume.toLocaleString()}</td>
        </tr>

        {activeCoinId === coin.id && (
          <tr className="bg-[#1e2329]">
            <td colSpan="6" className="p-4">
              {coin.sparkline_in_7d?.price ? (
                <CoinChart 
                  sparklinePriceData={coin.sparkline_in_7d.price} 
                  isPositive={coin.price_change_percentage_24h > 0} 
                />
              ) : (
                <p className="text-gray-400 text-sm text-center">Chart data unavailable.</p>
              )}
            </td>
          </tr>
        )}

      </React.Fragment>
    ))
  )}
</tbody>
    



</table>
</div>
</div>
);
};