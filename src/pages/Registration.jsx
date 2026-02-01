import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { User, Camera, RefreshCcw, CheckCircle2 } from 'lucide-react';

export default function Registration() {
  const [capturedCount, setCapturedCount] = useState(0);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">Student Registration</h1>
          <p className="text-slate-500 mt-2">Register new students with facial recognition data</p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Info Form */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold flex items-center gap-3 mb-6">
              <User className="text-primary" /> Student Information
            </h3>
            <div className="space-y-5">
              <InputGroup label="Student Name *" placeholder="Enter full name" hint="First and last name as per records" />
              <InputGroup label="Roll Number *" placeholder="Enter roll number" hint="Unique student identification number" />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Class *</label>
                  <select className="w-full p-3 bg-slate-50 border rounded-xl outline-none"><option>Select class</option></select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Section *</label>
                  <select className="w-full p-3 bg-slate-50 border rounded-xl outline-none"><option>Select section</option></select>
                </div>
              </div>
              <InputGroup label="Parent Mobile Number *" placeholder="Enter 10-digit mobile number" hint="For SMS notifications about attendance" />
            </div>
          </div>

          {/* Right: Face Capture */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold flex items-center gap-3">
                <Camera className="text-primary" /> Face Capture
              </h3>
              <span className="text-2xl font-bold text-slate-300">{capturedCount}/10 <span className="text-xs uppercase ml-1">Images</span></span>
            </div>

            <div className="aspect-video bg-slate-100 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-slate-200">
               <Camera size={48} className="text-slate-300 mb-2" />
               <p className="text-slate-400 text-sm italic">Camera not available</p>
            </div>

            <div className="mt-6 space-y-4">
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all" style={{width: `${capturedCount * 10}%`}}></div>
              </div>
              <div className="flex gap-4">
                <button onClick={() => setCapturedCount(prev => Math.min(prev+1, 10))} className="flex-1 bg-primary text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                  <Camera size={18}/> Capture Image
                </button>
                <button className="px-6 border border-slate-200 rounded-xl hover:bg-slate-50 flex items-center gap-2">
                  <RefreshCcw size={18}/> Restart
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Registration Summary Card */}
        <div className="mt-8 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm max-w-2xl">
           <h3 className="text-lg font-bold mb-6 border-b pb-4">Registration Summary</h3>
           <div className="space-y-4 mb-8">
              <SummaryRow label="Personal Details" status={false} />
              <SummaryRow label="Face Images" status={capturedCount >= 5} detail={`${capturedCount} of 5 minimum captured`} />
           </div>
           
           <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl flex gap-3 mb-6">
              <span className="text-orange-500 font-bold">⚠️</span>
              <div className="text-sm text-orange-800">
                <p className="font-bold">Registration Incomplete</p>
                <ul className="list-disc list-inside mt-1 opacity-80">
                  <li>Complete all personal details</li>
                  <li>Capture at least 5 face images</li>
                </ul>
              </div>
           </div>

           <button disabled className="w-full bg-slate-200 text-slate-400 py-4 rounded-xl font-bold cursor-not-allowed">
             Complete Registration
           </button>
        </div>
      </main>
    </div>
  );
}

const InputGroup = ({ label, placeholder, hint }) => (
  <div>
    <label className="block text-sm font-bold text-slate-700 mb-1">{label}</label>
    <input type="text" placeholder={placeholder} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
    <p className="text-[11px] text-slate-400 mt-1">{hint}</p>
  </div>
);

const SummaryRow = ({ label, status, detail }) => (
  <div className="flex items-center gap-4">
    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${status ? 'border-green-500 bg-green-50 text-green-500' : 'border-slate-300'}`}>
      {status && <CheckCircle2 size={14}/>}
    </div>
    <div>
      <p className={`font-medium ${status ? 'text-slate-800' : 'text-slate-400'}`}>{label}</p>
      {detail && <p className="text-xs text-slate-500">{detail}</p>}
    </div>
  </div>
);