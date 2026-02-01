import { ShieldCheck, Camera, Bell, FileBarChart, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard'); // Direct navigation for frontend demo
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary text-white rounded-lg font-bold">🎓</div>
          <div>
            <h1 className="font-bold text-xl text-slate-800">Student Attendance System</h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest">Automated Face Recognition Platform</p>
          </div>
        </div>
        <Link festivals to="/" className="text-slate-600 hover:text-primary flex items-center gap-2">
          ← Back to Home
        </Link>
      </div>

      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-8 items-start">
        {/* Login Form Card */}
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-4">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Administrator Login</h2>
            <p className="text-slate-500 mt-2">Sign in to access the management dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Username / Email *</label>
              <input type="email" placeholder="Enter your email address" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Password *</label>
              <input type="password" placeholder="Enter your password" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" required />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-300" /> Remember me
              </label>
              <a href="#" className="text-primary font-bold hover:underline">Forgot password?</a>
            </div>
            <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-900 shadow-lg shadow-primary/20 transition-all">
              Login to Dashboard
            </button>
          </form>

          <div className="mt-8 p-4 bg-blue-50/50 border border-blue-100 rounded-xl">
             <p className="text-xs text-blue-600 font-bold uppercase mb-2">Demo Credentials</p>
             <p className="text-sm text-slate-600 font-mono">User: admin@school.edu <br/> Pass: Admin@2026</p>
          </div>
        </div>

        {/* Features Info Panel */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800">Why Choose Our System?</h3>
          <p className="text-slate-500">Streamline attendance management with cutting-edge technology.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FeatureSmall icon={<Camera size={20}/>} title="Face Recognition" desc="AI-powered identification" />
            <FeatureSmall icon={<Bell size={20}/>} title="SMS Notifications" desc="Real-time parent alerts" />
            <FeatureSmall icon={<FileBarChart size={20}/>} title="Detailed Reports" desc="Analytics with export" />
            <FeatureSmall icon={<Clock size={20}/>} title="Time Tracking" desc="Entry & Exit monitoring" />
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 mt-8">
            <h4 className="font-bold flex items-center gap-2 text-slate-800 mb-4">
              <span className="text-blue-500">ℹ</span> System Requirements
            </h4>
            <ul className="text-sm text-slate-600 space-y-3">
              <li className="flex items-center gap-2">✅ Modern web browser with camera access</li>
              <li className="flex items-center gap-2">✅ Stable internet connection required</li>
              <li className="flex items-center gap-2">✅ Minimum screen resolution: 1024×768</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const FeatureSmall = ({ icon, title, desc }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
    <div className="text-primary mb-3">{icon}</div>
    <h4 className="font-bold text-slate-800">{title}</h4>
    <p className="text-xs text-slate-500 leading-relaxed mt-1">{desc}</p>
  </div>
);