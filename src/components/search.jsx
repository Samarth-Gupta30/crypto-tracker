import React, { useEffect, useRef } from "react";

export default function Search({
  query,
  setQuery,
  showFilter,
  setShowFilter,
  selectedFilter,
  setSelectedFilter,
}) {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowFilter(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setShowFilter]);

  const handleFilterSelect = (value) => {
    setSelectedFilter(value);
    setShowFilter(false);
  };

  const filterOptions = [
    { label: "All Coins", value: "all" },
    { label: "📈 Top Gainers", value: "gainers" },
    { label: "📉 Top Losers", value: "losers" },
    { label: "💲 Price > $100", value: "price" },
    { label: "🏦 Market Cap > 100B", value: "marketcap" },
  ];

  return (
    <div className="w-full px-4 my-6">
      <div className="flex items-center gap-3 w-full max-w-5xl mx-auto">
        <div ref={menuRef} className="relative flex-shrink-0">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setShowFilter((prev) => !prev);
            }}
            className="h-14 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-medium shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{selectedFilter === "all" ? "Filter" : "Filter •"}</span>
          </button>

          {showFilter && (
            <div className="absolute top-16 left-0 w-56 rounded-xl border border-gray-200/50 dark:border-zinc-700/50 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl shadow-xl z-50 overflow-hidden transition-all duration-300">
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleFilterSelect(option.value)}
                  className={`w-full text-left px-4 py-3 font-medium hover:bg-slate-500/10 dark:hover:bg-white/10 transition-colors duration-200 ${
                    selectedFilter === option.value
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "text-slate-700 dark:text-zinc-200"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cryptocurrency..."
            className="w-full h-14 pl-6 pr-5 rounded-2xl bg-white border border-gray-200 shadow-lg text-gray-700 placeholder:text-gray-400 outline-none transition-all duration-300 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500 hover:shadow-xl"
          />
        </div>

        <button
          type="button"
          className="h-14 px-8 rounded-2xl bg-red-500 text-white font-medium shadow-lg hover:bg-red-600 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer"
        >
          <span>Search</span>
        </button>
      </div>
    </div>
  );
}
