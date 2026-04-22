import React, { useState } from 'react';
import { ClipboardCheck, Camera, CheckCircle2, AlertCircle, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const pharmaceuticalChecklist = [
  { id: 1, text: 'Controlled substances ledger audit', category: 'Pharmacy' },
  { id: 2, text: 'Temperature logs for medication fridge', category: 'Storage' },
  { id: 3, text: 'Expired medication disposal verification', category: 'Safety' },
  { id: 4, text: 'Labelling accuracy on unit dose packages', category: 'Process' },
  { id: 5, text: 'Staff adherence to high-alert drug protocols', category: 'Staff' },
];

export const Audit = () => {
  const [completed, setCompleted] = useState<number[]>([]);

  const toggleComplete = (id: number) => {
    setCompleted(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-t-4 border-t-blue-600">
        <div>
          <h1 className="text-xl font-bold text-slate-900 leading-none">Smart Auditing System</h1>
          <p className="text-slate-500 text-xs mt-1 font-medium">Conduct pharmaceutical inspections and facility audits digitally.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <ClipboardCheck size={16} /> New Audit Session
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-3 rounded-lg border border-slate-200 flex items-center gap-3 shadow-sm">
            <Search className="text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="البحث في بنود التدقيق..." 
              className="w-full outline-none bg-transparent text-sm text-slate-900"
            />
          </div>

          <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">Pharmaceutical Inspection Checklist</span>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{completed.length} / {pharmaceuticalChecklist.length} Completed</span>
            </div>
            <div className="divide-y divide-slate-100">
              {pharmaceuticalChecklist.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  className="p-3.5 flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <button 
                      onClick={() => toggleComplete(item.id)}
                      className={cn(
                        "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                        completed.includes(item.id) 
                          ? 'bg-emerald-500 border-emerald-500 text-white' 
                          : 'border-slate-300 bg-white hover:border-blue-400'
                      )}
                    >
                      {completed.includes(item.id) && <CheckCircle2 size={12} />}
                    </button>
                    <div>
                      <p className={cn("text-sm font-bold transition-all", completed.includes(item.id) ? 'text-slate-400 italic font-normal' : 'text-slate-900')}>
                        {item.text}
                      </p>
                      <span className="text-[9px] uppercase font-black tracking-widest text-slate-400">{item.category}</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-all">
                      <Camera size={16} />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-all">
                      <AlertCircle size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-t-4 border-t-emerald-500">
            <h3 className="font-bold text-sm mb-4">Inspection Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Compliance Rate</span>
                <span className="text-sm font-black text-emerald-600 italic">92%</span>
              </div>
              <div className="gauge-container">
                <div className="gauge-fill bg-emerald-500" style={{ width: '92%' }} />
              </div>
              
              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-[10px] font-bold text-slate-800 uppercase tracking-widest mb-2">Pending Critical Actions</h4>
                <div className="p-3 bg-red-50 rounded border border-red-100 text-[11px] text-red-700 italic">
                  Expired insulin detected in Cold Storage A. Immediate disposal and re-stocking required.
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-lg shadow-lg relative overflow-hidden border border-slate-800">
            <div className="relative z-10">
              <h3 className="font-bold text-sm mb-2">Ready to sync?</h3>
              <p className="text-slate-400 text-[11px] mb-4 font-medium leading-relaxed">Push audited data to the central Regional Health Directorate in Arish.</p>
              <button className="bg-blue-600 text-white font-bold py-2 rounded text-[10px] uppercase tracking-widest w-full hover:bg-blue-700 transition-colors">
                Sync with Directorate
              </button>
            </div>
            <div className="absolute -bottom-6 -right-6 opacity-5 rotate-12">
              <ClipboardCheck size={80} />
            </div>
          </div>
        </div>
      </div>
    </div>

  );
};
