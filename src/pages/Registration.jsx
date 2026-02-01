import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Camera, CheckCircle } from 'lucide-react';

export default function Registration({ onRegister }) {
  const [count, setCount] = useState(0);
  const [formData, setFormData] = useState({ name: '', roll: '', class: '', phone: '' });

  const handleCapture = () => {
    if (count < 10) setCount(count + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (count < 5) return alert("Capture at least 5 images!");
    onRegister(formData);
    alert("Student Registered Locally!");
    setCount(0); // Reset for next student
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Student Registration</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm border space-y-4">
            <input type="text" placeholder="Student Name" className="w-full p-3 border rounded-xl" onChange={e => setFormData({...formData, name: e.target.value})} required />
            <input type="text" placeholder="Roll Number" className="w-full p-3 border rounded-xl" onChange={e => setFormData({...formData, roll: e.target.value})} required />
            <button type="submit" className="w-full bg-blue-900 text-white py-3 rounded-xl font-bold">Complete Registration</button>
          </form>

          <div className="bg-white p-8 rounded-3xl border text-center">
            <div className="text-2xl font-bold mb-4">{count}/10 Images</div>
            <div className="aspect-video bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
               <Camera size={48} className="text-slate-300" />
            </div>
            <button onClick={handleCapture} className="bg-blue-600 text-white px-6 py-2 rounded-xl">Capture Face</button>
          </div>
        </div>
      </main>
    </div>
  );
}