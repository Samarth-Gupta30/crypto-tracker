import React from 'react';
// 🆕 Make sure to install recharts in your terminal if you haven't yet: npm install recharts
import { ResponsiveContainer, AreaChart, Area, YAxis, Tooltip } from 'recharts';

export default function CoinChart({ sparklinePriceData, isPositive }) {
  // Recharts needs an array of objects to map points correctly
  const formattedData = sparklinePriceData.map((price) => ({ price }));

  // Dynamically change chart color based on the coin's 24h market trend
  const chartColor = isPositive ? "#0ecb81" : "#f6465d";
  const fillGradient = isPositive ? "rgba(14, 203, 129, 0.1)" : "rgba(246, 70, 93, 0.1)";

  return (
    <div className="w-full h-36 bg-[#181a20] p-4 rounded border border-[#2b3139] mt-2">
      <p className="text-xs text-gray-400 mb-2 font-medium">7-Day Price History</p>
      
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={formattedData}>
          {/* domain=['dataMin', 'dataMax'] optimizes the zoom scale dynamically */}
          <YAxis hide domain={['dataMin', 'dataMax']} />
          
          <Tooltip 
            formatter={(value) => [`$${value.toLocaleString()}`, 'Price']}
            contentStyle={{ 
              backgroundColor: '#1e2329', 
              borderColor: '#2b3139', 
              color: '#fff',
              borderRadius: '4px'
            }}
          />
          
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke={chartColor} 
            fill={fillGradient} 
            strokeWidth={2} 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
