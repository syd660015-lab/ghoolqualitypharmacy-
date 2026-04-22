import React, { useState } from 'react';
import { ShieldAlert, FileText, BarChart3, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { exportToCSV, exportToPDF } from '../lib/exportUtils';

const incidentTypes = [
  'Medication Error',
  'Equipment Failure',
  'Clinical Oversight',
  'Technical Breakdown',
  'Administrative Delay'
];

export const RiskManagement = () => {
  const [reports, setReports] = useState([
    { id: 1, type: 'Medication Error', severity: 'High', status: 'In Review', date: '2026-04-20', description: 'Incorrect dosage of antibiotic administered.' },
    { id: 2, type: 'Technical Breakdown', severity: 'Medium', status: 'Resolved', date: '2026-04-18', description: 'HIS system offline for 15 minutes.' },
  ]);
  const [isReporting, setIsReporting] = useState(false);
  const [newReport, setNewReport] = useState({ type: 'Medication Error', severity: 'Medium', description: '' });

  const addReport = () => {
    if (!newReport.description) return;
    const report = {
      id: reports.length + 1,
      ...newReport,
      status: 'In Review',
      date: new Date().toISOString().split('T')[0]
    };
    setReports([report, ...reports]);
    setIsReporting(false);
    setNewReport({ type: 'Medication Error', severity: 'Medium', description: '' });
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-t-4 border-t-rose-600">
        <div>
          <h1 className="text-xl font-bold text-slate-900 leading-none">Risk Management Module</h1>
          <p className="text-slate-500 text-xs mt-1 font-medium italic">Monitor, report, and analyze medical errors and facility risks.</p>
        </div>
        <button 
          onClick={() => setIsReporting(true)}
          className="bg-rose-600 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-rose-700 transition-colors shadow-sm"
        >
          <ShieldAlert size={16} /> Report Incident
        </button>
      </div>

      <AnimatePresence>
        {isReporting && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white border-2 border-rose-100 rounded-lg overflow-hidden shadow-md"
          >
            <div className="p-5 space-y-4">
              <h3 className="text-sm font-black uppercase tracking-widest text-rose-600">New Incident Report</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 block mb-1">Type</label>
                  <select 
                    value={newReport.type}
                    onChange={(e) => setNewReport({...newReport, type: e.target.value})}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs outline-none focus:ring-1 focus:ring-rose-500"
                  >
                    {incidentTypes.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 block mb-1">Severity</label>
                  <select 
                    value={newReport.severity}
                    onChange={(e) => setNewReport({...newReport, severity: e.target.value})}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs outline-none focus:ring-1 focus:ring-rose-500"
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 block mb-1">Description</label>
                <textarea 
                  value={newReport.description}
                  onChange={(e) => setNewReport({...newReport, description: e.target.value})}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs outline-none focus:ring-1 focus:ring-rose-500 h-24 resize-none"
                  placeholder="Describe what happened..."
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={addReport}
                  className="flex-1 bg-rose-600 text-white py-2 rounded text-[10px] font-black uppercase tracking-widest hover:bg-rose-700 transition-colors"
                >
                  Submit Report
                </button>
                <button 
                  onClick={() => setIsReporting(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-500 rounded text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Incidents', value: 42, icon: FileText, color: 'blue' },
          { label: 'High Severity', value: 3, icon: AlertTriangle, color: 'red' },
          { label: 'Avg Resolution', value: '1.4d', icon: Clock, color: 'purple' },
          { label: 'Compliance Rate', value: '98%', icon: CheckCircle, color: 'green' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
            <div className={cn("p-2 w-fit rounded mb-3", 
              stat.color === 'blue' ? 'bg-blue-50 text-blue-600' :
              stat.color === 'red' ? 'bg-rose-50 text-rose-600' :
              stat.color === 'purple' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'
            )}>
              <stat.icon size={18} />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-2xl font-black text-slate-900 italic leading-none">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-4">
            <h3 className="text-xs font-bold flex items-center gap-2 uppercase tracking-widest text-slate-700">
              <BarChart3 size={16} className="text-blue-500" /> Recent Incident Logs
            </h3>
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  const headers = ['الحادثة', 'الوصف', 'الخطورة', 'التاريخ', 'الحالة'];
                  const rows = reports.map(r => [r.type, r.description, r.severity, r.date, r.status]);
                  exportToCSV(headers, rows, 'سجل_البلاغات');
                }}
                className="text-[9px] text-emerald-600 font-bold uppercase tracking-widest hover:underline px-2 py-0.5 bg-emerald-50/50 rounded border border-emerald-100"
              >
                CSV
              </button>
              <button 
                onClick={() => {
                  const headers = ['Type', 'Description', 'Severity', 'Date', 'Status'];
                  const rows = reports.map(r => [r.type, r.description, r.severity, r.date, r.status]);
                  exportToPDF(headers, rows, 'Risk Incident Report', 'incident_report');
                }}
                className="text-[9px] text-blue-600 font-bold uppercase tracking-widest hover:underline px-2 py-0.5 bg-blue-50/50 rounded border border-blue-100"
              >
                PDF
              </button>
            </div>
          </div>
          <select className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-white border border-slate-200 rounded outline-none cursor-pointer">
            <option>All Types</option>
            {incidentTypes.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 italic text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="px-6 py-3">الحادثة</th>
                <th className="px-6 py-3">الوصف</th>
                <th className="px-6 py-3">الخطورة</th>
                <th className="px-6 py-3">التاريخ</th>
                <th className="px-6 py-3">الحالة</th>
                <th className="px-6 py-3">RCA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-black text-slate-900 block text-xs underline decoration-blue-500/30 underline-offset-4">{report.type}</span>
                    <span className="text-[10px] text-slate-400 font-mono tracking-tighter">#INC-{1000 + report.id}</span>
                  </td>
                  <td className="px-6 py-4 max-w-[300px]">
                    <p className="text-[11px] text-slate-600 font-medium line-clamp-1 italic">"{report.description}"</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("text-[10px] font-black px-2 py-0.5 rounded shadow-sm uppercase tracking-widest",
                      report.severity === 'High' ? 'bg-rose-500 text-white' : 'bg-amber-500 text-white'
                    )}>
                      {report.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[11px] font-black font-mono text-slate-500">
                    {report.date}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-700 uppercase tracking-widest">
                      <span className={cn("status-dot", report.status === 'Resolved' ? 'bg-emerald-500' : 'bg-blue-500')} />
                      {report.status}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest underline decoration-2 decoration-blue-200 underline-offset-4">
                      ANALYZE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-slate-900 text-white p-6 rounded-lg shadow-xl relative overflow-hidden border border-slate-800">
          <div className="relative z-10">
            <h3 className="text-sm font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Automated RCA Analysis
            </h3>
            <p className="text-slate-400 text-[11px] mb-5 font-medium leading-relaxed">Our AI automatically initiates a Root Cause Analysis for every High-Severity incident to identify systemic failures.</p>
            <div className="p-4 bg-slate-800 rounded border border-slate-700 font-mono text-[10px] text-blue-400 leading-loose">
              <span className="text-slate-500">[SYSTEM]</span> Detected "Medication Error"<br/>
              <span className="text-slate-500">[ANALYSIS]</span> Pattern matches event in Arish Pharmacy (Mar 24)<br/>
              <span className="text-slate-500">[ACTION]</span> Mandatory re-training module assigned.
            </div>
          </div>
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <ShieldAlert size={100} />
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm flex flex-col">
          <h3 className="font-bold text-xs uppercase tracking-widest text-slate-700 mb-4 px-2">Risk Heatmap - Hospital Wide</h3>
          <div className="flex-1 min-h-[160px] bg-slate-50 rounded border border-slate-100 p-3 grid grid-cols-8 grid-rows-4 gap-1.5 relative">
            {Array.from({length: 32}).map((_, i) => (
              <div 
                key={i} 
                className={cn("rounded-sm shadow-inner transition-all hover:scale-110 cursor-pointer", 
                  i === 2 || i === 7 || i === 18 ? 'bg-rose-500/60 ring-2 ring-rose-500/20' : 
                  i === 5 || i === 22 || i === 30 ? 'bg-amber-400/60 ring-2 ring-amber-400/20' : 'bg-emerald-400/20 ring-1 ring-emerald-400/5'
                )} 
              />
            ))}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] bg-white/80 backdrop-blur px-3 py-1.5 rounded shadow-sm border border-slate-100">
                Live Spatial Intelligence
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

  );
};
