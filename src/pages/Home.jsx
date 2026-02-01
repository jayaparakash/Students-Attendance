import { Link } from 'react-router-dom';
import { Camera, ShieldCheck, Bell, Zap, BarChart3, Clock, UserPlus, Globe, Lock, CheckCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* 1. Navbar */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-primary font-bold text-xl">
          <div className="p-2 bg-primary text-white rounded-lg">🎓</div>
          Automated Attendance
        </div>
        <Link to="/login" className="btn-primary">Admin Login →</Link>
      </nav>

      {/* 2. Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-6xl font-extrabold text-slate-900 leading-tight">
            Smart Attendance Management with <span className="text-primary">Facial Recognition</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Streamline student tracking through automated face recognition and liveness detection, 
            eliminating manual processes while providing real-time parent notifications.
          </p>
          <div className="mt-10 flex gap-4">
            <Link to="/login" className="btn-primary py-4 px-8 text-lg">Admin Login</Link>
            <button className="px-8 py-4 border border-slate-200 rounded-lg hover:bg-slate-50 font-bold">Explore Features ↓</button>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100">
          <div className="flex items-center gap-4 mb-8">
            <Camera className="text-primary w-8 h-8" />
            <div>
              <h3 className="font-bold text-xl">System Status</h3>
              <p className="text-sm text-slate-400">Real-time monitoring</p>
            </div>
          </div>
          <StatusRow label="Camera System" status="Active" color="text-green-500" />
          <StatusRow label="SSL Security" status="Enabled" color="text-green-500" />
          <StatusRow label="System Database" status="Connected" color="text-green-500" />
        </div>
      </main>

      {/* 3. Features Grid (From your Screenshot 226/227) */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-primary font-bold flex items-center justify-center gap-2 mb-4">
            <Zap size={18} /> Key Features
          </span>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Powerful Features for Modern Education</h2>
          <p className="text-slate-500 mb-16">Everything you need to manage student attendance efficiently and effectively</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard icon={<Camera className="text-primary"/>} title="Facial Recognition" desc="Advanced AI-powered recognition with liveness detection." />
            <FeatureCard icon={<Bell className="text-orange-500"/>} title="SMS Notifications" desc="Real-time alerts sent to parents for student entry and absence." />
            <FeatureCard icon={<BarChart3 className="text-green-500"/>} title="Detailed Reports" desc="Generate date-wise and student-wise reports with PDF/Excel export." />
            <FeatureCard icon={<Clock className="text-red-500"/>} title="Time Slot Management" desc="Flexible selection for attendance sessions with automatic detection." />
            <FeatureCard icon={<UserPlus className="text-blue-500"/>} title="Student Registration" desc="Easy enrollment with personal details and webcam face capture." />
            <FeatureCard icon={<Globe className="text-emerald-500"/>} title="Real-time Dashboard" desc="Comprehensive status cards and daily present/absent counts." />
          </div>
        </div>
      </section>

      {/* 4. Trusted Platform (From your Screenshot 228) */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">Trusted & Secure Platform</h2>
        <p className="text-slate-500 mb-12">Your data security and privacy are our top priorities</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <SecurityCard icon={<Lock className="text-green-500"/>} title="SSL Secured" desc="256-bit encryption" />
          <SecurityCard icon={<ShieldCheck className="text-green-500"/>} title="Certified System" desc="Educational standards compliant" />
          <SecurityCard icon={<ShieldCheck className="text-green-500"/>} title="Data Privacy" desc="GDPR compliant" />
          <SecurityCard icon={<CheckCircle className="text-green-500"/>} title="Verified Platform" desc="Trusted by institutions" />
        </div>
      </section>

      {/* 5. Footer (From your Screenshot 230) */}
      <footer className="border-t py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-1">
            <div className="flex items-center gap-2 text-primary font-bold text-lg mb-4">
              🎓 Student Attendance
            </div>
            <p className="text-slate-500 text-sm">Automated attendance management powered by facial recognition technology.</p>
          </div>
          <FooterColumn title="Product" links={['Features', 'Security', 'Pricing']} />
          <FooterColumn title="Company" links={['About Us', 'Contact', 'Careers']} />
          <FooterColumn title="Support" links={['Help Center', 'FAQ', 'System Status']} />
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t text-slate-400 text-sm flex justify-between">
          <p>© 2026 Student Attendance System. All rights reserved.</p>
          <div className="flex gap-6"><span>Privacy Policy</span><span>Terms of Service</span></div>
        </div>
      </footer>
    </div>
  );
}

/* Helper Components */
const StatusRow = ({ label, status, color }) => (
  <div className="flex justify-between items-center p-4 border border-slate-50 rounded-xl mb-3 bg-slate-50/50">
    <span className="font-medium text-slate-700">{label}</span>
    <span className={`font-bold ${color}`}>{status}</span>
  </div>
);

const FeatureCard = ({ icon, title, desc }) => (
  <div className="feature-card text-left">
    <div className="mb-4 p-3 bg-slate-50 rounded-2xl w-fit">{icon}</div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

const SecurityCard = ({ icon, title, desc }) => (
  <div className="p-6">
    <div className="flex justify-center mb-4">{icon}</div>
    <h4 className="font-bold">{title}</h4>
    <p className="text-xs text-slate-400 mt-1">{desc}</p>
  </div>
);

const FooterColumn = ({ title, links }) => (
  <div>
    <h4 className="font-bold mb-4">{title}</h4>
    <ul className="space-y-2 text-slate-500 text-sm">
      {links.map(l => <li key={l} className="hover:text-primary cursor-pointer transition-colors">{l}</li>)}
    </ul>
  </div>
);