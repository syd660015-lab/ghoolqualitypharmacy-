import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar,
  AreaChart, Area
} from 'recharts';
import { Activity, Users, Clock, ShieldCheck, AlertTriangle, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

import { exportToCSV, exportToPDF } from '../lib/exportUtils';

const data = [
  { name: 'Jan', performance: 85, satisfaction: 80, infections: 2 },
  { name: 'Feb', performance: 88, satisfaction: 82, infections: 1.5 },
  { name: 'Mar', performance: 92, satisfaction: 85, infections: 1.2 },
  { name: 'Apr', performance: 90, satisfaction: 88, infections: 1.1 },
  { name: 'May', performance: 95, satisfaction: 90, infections: 0.8 },
  { name: 'Jun', performance: 94, satisfaction: 92, infections: 0.7 },
];

const departmentStats = [
  { dept: 'قسم الطوارئ', audit: '94%', risk: 'منخفضة جداً', xp: 85, status: 'ممتاز', sColor: 'bg-emerald-100 text-emerald-700' },
  { dept: 'الصيدلية المركزية', audit: '98%', risk: 'منخفضة جداً', xp: 92, status: 'مثالي', sColor: 'bg-emerald-100 text-emerald-700' },
  { dept: 'قسم العناية المركزة', audit: '78%', risk: 'متوسطة', xp: 70, status: 'قيد المراجعة', sColor: 'bg-amber-100 text-amber-700' },
  { dept: 'العيادات الخارجية', audit: '85%', risk: 'منخفضة', xp: 90, status: 'جيد جداً', sColor: 'bg-blue-100 text-blue-700' },
];

const StatCard = ({ title, value, icon: Icon, trend, color, borderColor }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn("kpi-card", borderColor)}
  >
    <p className="text-[10px] text-slate-500 mb-1 font-bold uppercase tracking-wider">{title}</p>
    <div className="flex justify-between items-end">
      <div>
        <span className="text-2xl font-black text-slate-900 leading-none">{value}</span>
        <span className={cn("text-[10px] font-bold ml-1", trend > 0 ? "text-emerald-500" : "text-amber-500")}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </span>
      </div>
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center transition-colors", 
        color === 'blue' ? 'bg-blue-50 text-blue-600' :
        color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
        color === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'
      )}>
        <Icon size={20} />
      </div>
    </div>
  </motion.div>
);

export const Dashboard = () => {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Patient Satisfaction" value="92.4%" icon={Users} trend={2.1} color="blue" borderColor="border-blue-500" />
        <StatCard title="Infection Rate" value="1.15%" icon={Activity} trend={-0.3} color="emerald" borderColor="border-emerald-500" />
        <StatCard title="Avg Wait Time" value="14.2m" icon={Clock} trend={1.5} color="amber" borderColor="border-amber-500" />
        <StatCard title="ISO Compliance" value="88%" icon={ShieldCheck} trend={0} color="indigo" borderColor="border-indigo-500" />
      </div>

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-12 lg:col-span-8 bg-white rounded-lg shadow-sm p-5 border border-slate-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <span>تحليل أداء الأقسام</span>
              <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold uppercase tracking-widest">TQM Model</span>
            </h3>
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  const headers = ['القسم', 'التدقيق الرقمي', 'إدارة المخاطر', 'تقييم المرضى', 'الحالة'];
                  const rows = departmentStats.map(r => [r.dept, r.audit, r.risk, `${r.xp}%`, r.status]);
                  exportToCSV(headers, rows, 'تقرير_أداء_الأقسام');
                }}
                className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest hover:underline px-2 py-1 bg-emerald-50 rounded border border-emerald-100"
              >
                CSV تصدير
              </button>
              <button 
                onClick={() => {
                  const headers = ['القسم', 'التدقيق الرقمي', 'إدارة المخاطر', 'تقييم المرضى', 'الحالة'];
                  const rows = departmentStats.map(r => [r.dept, r.audit, r.risk, `${r.xp}%`, r.status]);
                  exportToPDF(headers, rows, 'Department Performance Report', 'report_departments');
                }}
                className="text-[10px] text-blue-600 font-bold uppercase tracking-widest hover:underline px-2 py-1 bg-blue-50 rounded border border-blue-100"
              >
                PDF تصدير
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-right border-collapse">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr className="uppercase tracking-widest text-[10px] font-bold">
                  <th className="py-3 px-4 text-right">القسم</th>
                  <th className="py-3 px-4">التدقيق الرقمي</th>
                  <th className="py-3 px-4">إدارة المخاطر</th>
                  <th className="py-3 px-4">تقييم المرضى</th>
                  <th className="py-3 px-4">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 italic">
                {departmentStats.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-4 font-bold text-slate-900 not-italic">{row.dept}</td>
                    <td className="py-4 px-4 font-mono text-blue-600 font-bold">{row.audit}</td>
                    <td className="py-4 px-4 text-emerald-600 font-bold">{row.risk}</td>
                    <td className="py-4 px-4">
                      <div className="gauge-container w-24">
                         <div className="gauge-fill bg-blue-500" style={{ width: `${row.xp}%` }} />
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={cn("text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter", row.sColor)}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-5">
          <div className="bg-slate-900 text-white rounded-lg p-5 shadow-lg flex flex-col justify-between border border-slate-800">
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-bold text-sm">تنبيهات المخاطر الآلية</h3>
              <span className="animate-pulse bg-rose-500 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">مباشر</span>
            </div>
            <div className="space-y-4">
              <div className="border-r-2 border-rose-500 pr-3 py-1">
                <p className="text-xs font-bold text-white">خطأ دوائي محتمل</p>
                <p className="text-[10px] text-slate-500">الجناح ب - الغرفة 204</p>
              </div>
              <div className="border-r-2 border-amber-500 pr-3 py-1">
                <p className="text-xs font-bold text-white">تأخر استجابة طوارئ</p>
                <p className="text-[10px] text-slate-500">نقطة الفرز - تجاوز 10 دقائق</p>
              </div>
              <div className="border-r-2 border-blue-500 pr-3 py-1">
                <p className="text-xs font-bold text-white">تحذير نقص مخزون</p>
                <p className="text-[10px] text-slate-500">صيدلية المستلزمات المعقمة</p>
              </div>
            </div>
            <button className="w-full bg-slate-800 hover:bg-slate-700 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest mt-6 border border-slate-700 transition-colors">
              عرض كل التنبيهات
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm flex flex-col">
            <h3 className="font-bold text-slate-800 mb-4 text-sm">وحدة التدريب والنمو</h3>
            <div className="space-y-5">
              <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="text-xl">📚</div>
                <div>
                  <p className="text-[11px] font-bold text-slate-900">دورة بروتوكول الجودة الرقمي</p>
                  <p className="text-[10px] text-slate-500 italic mt-0.5">تم إكمال 75% من الطاقم</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">التقدم الإجمالي للمنظمة</p>
                  <p className="text-[9px] font-bold text-slate-900">68%</p>
                </div>
                <div className="gauge-container h-1.5">
                  <div className="gauge-fill bg-emerald-500" style={{ width: '68%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
