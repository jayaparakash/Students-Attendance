import { Link } from 'react-router-dom'; // CRITICAL IMPORT
import Sidebar from '../components/Sidebar';
import { Users, CheckCircle, XCircle, MessageSquare } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: "Total Students", value: "248", change: "+12 this month", icon: <Users />, color: "blue" },
    { label: "Present Today", value: "186", change: "75% rate", icon: <CheckCircle />, color: "green" },
    { label: "Absent Today", value: "62", change: "25% rate", icon: <XCircle />, color: "red" },
    { label: "SMS Sent", value: "248", change: "100% delivery", icon: <MessageSquare />, color: "orange" },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8 bg-slate-50">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Welcome Back, Admin</h1>
          <p className="text-slate-500">Saturday, January 31, 2026 • 05:44 PM</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className={`p-3 rounded-lg inline-block mb-4 text-${s.color}-600 bg-${s.color}-50`}>
                {s.icon}
              </div>
              <h3 className="text-4xl font-bold">{s.value}</h3>
              <p className="text-slate-500 font-medium">{s.label}</p>
              <p className="text-xs mt-2 text-green-600 font-bold">{s.change}</p>
            </div>
          ))}
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-bold mb-6 text-slate-800">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* USE THE TO PROPERTY INSTEAD OF HREF */}
            <ActionCard title="Start Attendance" desc="Begin session with face recognition" link="/attendance" />
            <ActionCard title="Register Student" desc="Enroll new student with face data" link="/registration" />
            <ActionCard title="View Reports" desc="Export attendance logs (PDF/Excel)" link="/reports" />
          </div>
        </section>
      </main>
    </div>
  );
}

const ActionCard = ({ title, desc, link }) => (
  <Link to={link} className="bg-white p-6 rounded-xl border border-slate-200 hover:border-primary hover:shadow-lg transition-all group">
    <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{title}</h4>
    <p className="text-slate-500 text-sm mt-1">{desc}</p>
    <span className="text-primary mt-4 inline-block font-medium">Access →</span>
  </Link>
);