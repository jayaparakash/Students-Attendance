import { LayoutDashboard, UserPlus, Camera, FileText, LogOut } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';

export default function Sidebar() {
  const menu = [
    // These paths MUST match the "path" prop in your App.jsx Routes
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={20}/> },
    { name: "Registration", path: "/registration", icon: <UserPlus size={20}/> },
    { name: "Attendance", path: "/attendance", icon: <Camera size={20}/> },
    { name: "Reports", path: "/reports", icon: <FileText size={20}/> },
  ];

  return (
    <aside className="w-64 bg-white border-r flex flex-col h-screen sticky top-0">
      <div className="p-8 font-bold text-2xl text-[#1e3a8a] border-b mb-4">
        🎓 <span className="text-slate-800">Attendance</span>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {menu.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => 
              `flex items-center gap-3 p-3 rounded-xl font-medium transition-all ${
                isActive 
                ? 'bg-[#1e3a8a] text-white shadow-lg' 
                : 'text-slate-500 hover:bg-slate-50'
              }`
            }
          >
            {item.icon} {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t">
        {/* Wrap the whole button content in Link or use Link as the component */}
        <Link 
          to="/" 
          className="flex items-center gap-3 text-red-500 font-bold hover:bg-red-50 w-full p-3 rounded-xl transition-all"
        >
          <LogOut size={20} />
          Logout
        </Link>
      </div>
    </aside>
  );
}