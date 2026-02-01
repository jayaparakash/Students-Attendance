import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { FileDown, Filter, Calendar, FileText, Download } from 'lucide-react';

export default function Reports() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <main className="p-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-4xl font-bold text-slate-900">Attendance Reports</h1>
              <p className="text-slate-500 mt-1">View and analyze student attendance data with comprehensive filtering</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-white border border-slate-200 px-5 py-3 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-all">
                <Download size={20} /> Export Excel
              </button>
              <button className="flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-blue-900 transition-all">
                <FileText size={20} /> Download PDF
              </button>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm mb-8">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-6 uppercase tracking-wider text-xs">
              <Filter size={16} /> Report Filters
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <FilterSelect label="Report Type" options={['Date-wise Report', 'Student-wise Report', 'Monthly Summary']} />
              <FilterInput label="Start Date" type="date" />
              <FilterInput label="End Date" type="date" />
              <FilterSelect label="Class/Section" options={['All Classes', 'Grade 10-A', 'Grade 10-B']} />
            </div>
            <button className="mt-8 bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-900 transition-all">
              Generate Report
            </button>
          </div>

          {/* Empty State / Table Placeholder */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden min-h-[400px] flex flex-col items-center justify-center p-12 text-center">
             <div className="w-20 h-20 bg-slate-50 text-slate-200 rounded-3xl flex items-center justify-center mb-6">
                <FileDown size={40} />
             </div>
             <h3 className="text-2xl font-bold text-slate-800">Generate Your Report</h3>
             <p className="text-slate-500 max-w-sm mt-2">
                Select your desired filters and date range, then click "Generate Report" to view attendance data
             </p>
             <div className="flex gap-6 mt-8 text-sm font-bold text-slate-400">
                <span className="flex items-center gap-2"><Filter size={16}/> Apply Filters</span>
                <span className="flex items-center gap-2"><Download size={16}/> Export Data</span>
                <span className="flex items-center gap-2"><Calendar size={16}/> View Analytics</span>
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}

const FilterSelect = ({ label, options }) => (
  <div className="space-y-2">
    <label className="text-sm font-bold text-slate-700">{label} <span className="text-red-500">*</span></label>
    <select className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-primary">
      {options.map(opt => <option key={opt}>{opt}</option>)}
    </select>
  </div>
);

const FilterInput = ({ label, type }) => (
  <div className="space-y-2">
    <label className="text-sm font-bold text-slate-700">{label} <span className="text-red-500">*</span></label>
    <input type={type} className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-primary" />
  </div>
);