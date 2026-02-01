import React from 'react';
import { Bell, UserCircle, Search } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="h-20 bg-white border-b px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-2 font-bold text-xl text-primary">
         <span>🎓</span> Student Attendance
      </div>
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search..." className="bg-slate-100 border-none pl-10 pr-4 py-2 rounded-xl outline-none w-64" />
        </div>
        <div className="flex items-center gap-3 border-l pl-6">
          <div className="text-right">
            <p className="text-sm font-bold">Admin User</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Administrator</p>
          </div>
          <UserCircle size={35} className="text-slate-200" />
        </div>
      </div>
    </nav>
  );
}