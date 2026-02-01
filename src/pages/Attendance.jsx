import Sidebar from '../components/Sidebar';
import { Sun, Moon, CheckCircle2, UserCircle2, Clock, PlayCircle } from 'lucide-react';

export default function Attendance() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Start Attendance</h1>
            <p className="text-slate-500 mt-1">Real-time facial recognition and liveness detection</p>
          </div>
          <button className="px-6 py-2 border rounded-xl hover:bg-white transition-all text-sm font-medium">← Back to Dashboard</button>
        </header>

        {/* Status Banner */}
        <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-center gap-2 text-emerald-700 text-sm font-medium mb-8">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          Camera Ready
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Controls - 2/3 width */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h3 className="text-lg font-bold mb-4">Select Time Slot</h3>
              <div className="grid grid-cols-2 gap-4">
                <SlotCard active title="Afternoon Session" time="12:00 PM - 4:00 PM" icon={<Sun size={24}/>} />
                <SlotCard title="Evening Session" time="4:00 PM - 8:00 PM" icon={<Moon size={24}/>} />
              </div>
            </section>

            <section>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Live Camera Feed</h3>
                <span className="text-xs bg-slate-200 px-3 py-1 rounded-full text-slate-500 uppercase tracking-wider font-bold">Session Inactive</span>
              </div>
              <div className="aspect-video bg-white rounded-3xl border border-slate-200 flex flex-col items-center justify-center shadow-sm">
                 <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                 <p className="text-slate-500 font-medium">Initializing camera...</p>
              </div>
              <button className="w-full mt-6 bg-primary text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.01] transition-transform">
                <PlayCircle /> Start Attendance Session
              </button>
            </section>
          </div>

          {/* Stats & Recent - 1/3 width */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="font-bold text-slate-800">Session Info</h3>
                 <span className="text-orange-500 text-sm font-bold">Afternoon</span>
               </div>
               <div className="space-y-4">
                 <SessionDetail label="Date" value="Jan 31, 2026" />
                 <SessionDetail label="Started" value="--:--" />
               </div>
            </div>

            <div className="grid gap-4">
              <StatRow icon={<UserCircle2 className="text-emerald-500"/>} label="Present Today" val="0" />
              <StatRow icon={<CheckCircle2 className="text-blue-500"/>} label="Recognized" val="0" />
              <StatRow icon={<Clock className="text-orange-500"/>} label="Pending" val="45" />
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-[300px] flex flex-col">
              <h3 className="font-bold text-slate-800 mb-6">Recent Recognitions</h3>
              <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
                <UserCircle2 size={40} className="mb-2" />
                <p className="text-sm">No recognitions yet</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

const SlotCard = ({ active, title, time, icon }) => (
  <div className={`p-6 rounded-2xl border-2 transition-all cursor-pointer ${active ? 'border-primary bg-blue-50/50 shadow-md' : 'border-slate-100 bg-white hover:border-slate-200'}`}>
    <div className="flex justify-between items-start">
      <div className={`${active ? 'text-primary' : 'text-slate-400'}`}>{icon}</div>
      {active && <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center"><CheckCircle2 size={12} className="text-white"/></div>}
    </div>
    <h4 className={`mt-4 font-bold ${active ? 'text-primary' : 'text-slate-700'}`}>{title}</h4>
    <p className="text-xs text-slate-500 mt-1">{time}</p>
  </div>
);

const SessionDetail = ({ label, value }) => (
  <div className="flex justify-between text-sm">
    <span className="text-slate-400">{label}</span>
    <span className="font-bold text-slate-700">{value}</span>
  </div>
);

const StatRow = ({ icon, label, val }) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
    <div className="flex items-center gap-3">
      {icon} <span className="text-sm font-medium text-slate-500">{label}</span>
    </div>
    <span className="text-xl font-bold text-slate-800">{val}</span>
  </div>
);