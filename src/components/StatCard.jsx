import React from 'react';

export default function StatCard({ title, value, subtext, icon, color = "blue" }) {
  const themes = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-red-50 text-red-600",
    orange: "bg-orange-50 text-orange-600"
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${themes[color]}`}>
        {icon}
      </div>
      <h3 className="text-4xl font-bold text-slate-900">{value}</h3>
      <p className="font-bold text-slate-800 mt-1">{title}</p>
      <p className="text-xs text-slate-500 mt-2">{subtext}</p>
    </div>
  );
}