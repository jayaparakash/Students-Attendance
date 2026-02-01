import { useState } from 'react';
import { Camera, Maximize, RotateCw } from 'lucide-react';

export default function CameraFeed({ isRegistration = false }) {
  const [status, setStatus] = useState('initializing'); // initializing, active, error

  return (
    <div className="w-full bg-slate-900 rounded-3xl overflow-hidden relative shadow-2xl border-8 border-white">
      {/* Overlay Status */}
      <div className="absolute top-6 left-6 z-20">
        <div className="bg-black/40 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full animate-pulse ${status === 'active' ? 'bg-green-500' : 'bg-orange-500'}`}></div>
          <span className="text-xs text-white font-bold uppercase tracking-widest">
            {isRegistration ? 'Capture Mode' : 'Detection Active'}
          </span>
        </div>
      </div>

      {/* Main Feed Area */}
      <div className="aspect-video flex flex-col items-center justify-center text-white p-12">
        {status === 'initializing' ? (
          <div className="text-center animate-in fade-in duration-700">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6 mx-auto"></div>
            <p className="text-xl font-medium text-slate-300">Initializing camera...</p>
            <p className="text-sm text-slate-500 mt-2">Checking hardware permissions</p>
          </div>
        ) : (
          <div className="relative border-2 border-white/20 rounded-2xl w-64 h-64 flex flex-col items-center justify-center">
             <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
             <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
             <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
             <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
             <Camera className="text-white/10" size={64} />
          </div>
        )}
      </div>

      {/* Camera Controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/40 backdrop-blur-lg p-2 rounded-2xl border border-white/10">
        <button onClick={() => setStatus('active')} className="p-3 text-white hover:bg-white/20 rounded-xl transition-all">
          <RotateCw size={20} />
        </button>
        <button className="bg-white text-primary p-4 rounded-xl shadow-xl hover:scale-105 transition-all">
          <Camera size={24} />
        </button>
        <button className="p-3 text-white hover:bg-white/20 rounded-xl transition-all">
          <Maximize size={20} />
        </button>
      </div>
    </div>
  );
}