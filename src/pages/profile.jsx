import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext"; // Verify this exact relative path to your context file

export default function Profile() {
  // 1. Consume your global theme state parameters from context
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  return (
    <div className={`min-h-screen p-10 transition-colors duration-300 ${
      isDark ? "bg-[#0b0e11] text-[#eaecef]" : "bg-gray-100 text-gray-900"
    }`}>
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h1 className={`text-4xl font-black tracking-tight uppercase mb-8 ${
          isDark ? "text-[#eaecef]" : "text-slate-800"
        }`}>
          My Profile Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Left Profile Card */}
          <div className={`rounded-3xl shadow-lg p-8 text-center border transition-all ${
            isDark ? "bg-[#181a20] border-[#2b3139]" : "bg-white border-gray-200"
          }`}>
            <img
              src="sam.png"
              alt="Profile"
              className="w-32 h-32 rounded-full mx-auto mb-5 object-cover border-2 border-[#0ecb81]"
            />

            <h2 className={`text-2xl font-bold ${isDark ? "text-[#eaecef]" : "text-slate-800"}`}>
              Samarth Gupta
            </h2>

            <p className={isDark ? "text-[#848e9c]" : "text-gray-500"}>
              Computer Science Student
            </p>

            <button className="mt-6 w-full bg-[#0ecb81] text-white py-3 rounded-xl font-semibold hover:bg-emerald-600 transition cursor-pointer">
              Edit Custom Profile
            </button>
          </div>

          {/* Right Section Matrix */}
          <div className="md:col-span-2 space-y-6">

            {/* Personal Information Module */}
            <div className={`rounded-3xl shadow-lg p-8 border transition-all ${
              isDark ? "bg-[#181a20] border-[#2b3139]" : "bg-white border-gray-200"
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${isDark ? "text-[#eaecef]" : "text-slate-800"}`}>
                Telemetry Personal Information
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className={isDark ? "text-[#848e9c]" : "text-gray-500"}>Full Name</p>
                  <p className={`font-semibold ${isDark ? "text-[#eaecef]" : "text-slate-800"}`}>
                    Samarth Gupta
                  </p>
                </div>

                <div>
                  <p className={isDark ? "text-[#848e9c]" : "text-gray-500"}>Email Communication Routing</p>
                  <p className={`font-semibold ${isDark ? "text-[#eaecef]" : "text-slate-800"}`}>
                    samarth@gmail.com
                  </p>
                </div>

                <div>
                  <p className={isDark ? "text-[#848e9c]" : "text-gray-500"}>System User ID Token</p>
                  <p className="font-semibold font-mono text-[#0ecb81]">
                    CT-2026-001
                  </p>
                </div>

                <div>
                  <p className={isDark ? "text-[#848e9c]" : "text-gray-500"}>Country Origin</p>
                  <p className={`font-semibold ${isDark ? "text-[#eaecef]" : "text-slate-800"}`}>
                    India
                  </p>
                </div>
              </div>
            </div>

            {/* Portfolio Statistics Badges */}
            <div className={`rounded-3xl shadow-lg p-8 border transition-all ${
              isDark ? "bg-[#181a20] border-[#2b3139]" : "bg-white border-gray-200"
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${isDark ? "text-[#eaecef]" : "text-slate-800"}`}>
                Portfolio Real-Time Summary
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                <div className={`rounded-2xl p-5 ${isDark ? "bg-[#0b0e11]" : "bg-gray-100"}`}>
                  <p className={isDark ? "text-[#848e9c]" : "text-gray-500"}>Portfolio Cap</p>
                  <h2 className="text-2xl font-black text-[#0ecb81] font-mono">$18,240</h2>
                </div>

                <div className={`rounded-2xl p-5 ${isDark ? "bg-[#0b0e11]" : "bg-gray-100"}`}>
                  <p className={isDark ? "text-[#848e9c]" : "text-gray-500"}>Active Coins</p>
                  <h2 className={`text-2xl font-bold font-mono ${isDark ? "text-[#eaecef]" : "text-slate-800"}`}>12</h2>
                </div>

                <div className={`rounded-2xl p-5 ${isDark ? "bg-[#0b0e11]" : "bg-gray-100"}`}>
                  <p className={isDark ? "text-[#848e9c]" : "text-gray-500"}>Watchlist Rows</p>
                  <h2 className={`text-2xl font-bold font-mono ${isDark ? "text-[#eaecef]" : "text-slate-800"}`}>18</h2>
                </div>

                <div className={`rounded-2xl p-5 ${isDark ? "bg-[#0b0e11]" : "bg-gray-100"}`}>
                  <p className={isDark ? "text-[#848e9c]" : "text-gray-500"}>Net Yield Profit</p>
                  <h2 className="text-2xl font-black text-[#0ecb81] font-mono">+24%</h2>
                </div>
              </div>
            </div>

            {/* Account Infrastructure Settings */}
            <div className={`rounded-3xl shadow-lg p-8 border transition-all ${
              isDark ? "bg-[#181a20] border-[#2b3139]" : "bg-white border-gray-200"
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${isDark ? "text-[#eaecef]" : "text-slate-800"}`}>
                Account Control Parameters
              </h3>

              <div className="space-y-4">
                {/* ── ACTIVE WORKING INTERACTIVE THEME MODE TOGGLE ROW ── */}
                <div className="flex justify-between items-center border-b border-gray-700 border-opacity-10 pb-3">
                  <span className={isDark ? "text-[#848e9c]" : "text-gray-600"}>Application Layout View Mode</span>
                  <button 
                    onClick={toggleTheme}
                    className={`px-4 py-1.5 text-xs font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                      isDark 
                        ? "bg-[#0b0e11] border-[#2b3139] text-[#eaecef] hover:bg-gray-800" 
                        : "bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {isDark ? "☀️ ENFORCE LIGHT MODE" : "🌙 ENFORCE DARK MODE"}
                  </button>
                </div>

                <div className="flex justify-between items-center border-b border-gray-700 border-opacity-10 pb-3">
                  <span className={isDark ? "text-[#848e9c]" : "text-gray-600"}>Two-Factor Telemetry Authentication</span>
                  <span className="text-[#0ecb81] font-semibold text-sm">SECURE_ENABLED</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className={isDark ? "text-[#848e9c]" : "text-gray-600"}>System Event Notifications Broadcast</span>
                  <span className={`font-semibold text-sm ${isDark ? "text-[#eaecef]" : "text-slate-800"}`}>ENABLED</span>
                </div>
              </div>

              <button className="mt-8 bg-[#f6465d] hover:bg-red-600 text-white px-6 py-3 rounded-xl transition font-medium cursor-pointer shadow-sm">
                Disconnect / Logout
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
