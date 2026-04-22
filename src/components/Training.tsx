import React from 'react';
import { PlayCircle, Award, BookOpen, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const courses = [
  { id: 1, title: 'Introduction to TQM in Health', dur: '45m', completed: 100, image: 'https://picsum.photos/seed/health1/400/225' },
  { id: 2, title: 'ISO 9001:2015 for Hospitals', dur: '1.5h', completed: 0, image: 'https://picsum.photos/seed/health2/400/225' },
  { id: 3, title: 'Digital Transformation Protocols', dur: '1h', completed: 45, image: 'https://picsum.photos/seed/health3/400/225' },
  { id: 4, title: 'Pharmaceutical Control Standards', dur: '2h', completed: 0, image: 'https://picsum.photos/seed/health4/400/225' },
];

export const Training = () => {
  return (
    <div className="space-y-5">
      <div className="bg-slate-900 text-white p-8 rounded-lg shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-1">E-Learning Unit</h1>
          <p className="text-slate-400 text-xs font-medium">Expand your knowledge with certified quality training for healthcare professionals.</p>
          <div className="flex gap-6 mt-6">
            <div className="flex items-center gap-2">
              <Award size={18} className="text-amber-500" />
              <span className="text-[10px] uppercase font-black tracking-widest text-slate-300">12 Certified Staff</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={18} className="text-blue-500" />
              <span className="text-[10px] uppercase font-black tracking-widest text-slate-300">4 New Modules</span>
            </div>
          </div>
        </div>
        <div className="bg-slate-800/50 p-6 rounded border border-slate-700 w-full md:w-fit backdrop-blur-sm">
          <p className="text-[9px] uppercase font-black tracking-[0.2em] text-slate-500 mb-2">Internal Growth Progress</p>
          <p className="text-2xl font-black italic lora leading-none">62% Overall</p>
          <div className="gauge-container h-1.5 mt-3 bg-slate-700">
            <div className="gauge-fill bg-blue-500" style={{ width: '62%' }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {courses.map((course) => (
          <motion.div 
            key={course.id}
            whileHover={{ y: -3 }}
            className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col group cursor-pointer"
          >
            <div className="relative aspect-video">
              <img 
                src={course.image} 
                alt={course.title} 
                className="w-full h-full object-cover grayscale-[0.2] transition-all group-hover:grayscale-0 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <PlayCircle className="text-white" size={40} />
              </div>
              {course.completed === 100 && (
                <div className="absolute top-2 right-2 bg-emerald-500 text-white p-1 rounded shadow-lg">
                  <Award size={14} />
                </div>
              )}
            </div>
            <div className="p-4 flex-1 flex flex-col border-t border-slate-100">
              <h3 className="font-bold text-slate-900 text-xs mb-3 line-clamp-1 uppercase tracking-tight">{course.title}</h3>
              <div className="flex items-center gap-3 mt-auto">
                <div className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-slate-400">
                  <Clock size={10} /> {course.dur}
                </div>
                <div className="flex-1 gauge-container h-1">
                  <div className={`gauge-fill bg-blue-500`} style={{ width: `${course.completed}%` }} />
                </div>
                <span className="text-[9px] font-black text-slate-400 italic">{course.completed}%</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-t-4 border-t-indigo-600">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-sm uppercase tracking-widest text-slate-800">Upcoming Live Workshops</h3>
          <button className="text-[9px] font-black text-blue-600 uppercase tracking-widest hover:underline">View Calendar</button>
        </div>
        <div className="space-y-3">
          {[
            { title: 'TQM Advanced Framework Overview', date: 'April 25, 10:00 AM', trainer: 'Dr. Sarah Wilson' },
            { title: 'Risk Mitigation Strategies', date: 'April 28, 02:00 PM', trainer: 'Prof. Mark H.' },
          ].map((workshop, i) => (
            <div key={i} className="flex justify-between items-center p-3.5 rounded border border-slate-100 hover:border-blue-200 hover:bg-slate-50 transition-all cursor-pointer group shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-slate-900 flex flex-col items-center justify-center text-white shadow-lg border border-slate-800">
                   <span className="text-[8px] font-black uppercase leading-none opacity-60 tracking-tighter">{workshop.date.split(' ')[0]}</span>
                   <span className="text-sm font-black leading-none italic">{workshop.date.split(' ')[1].replace(',', '')}</span>
                </div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors underline decoration-transparent group-hover:decoration-blue-200 underline-offset-4">{workshop.title}</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5 font-medium italic">Workshop with {workshop.trainer}</p>
                </div>
              </div>
              <ChevronRight className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" size={16} />
            </div>
          ))}
        </div>
      </div>
    </div>

  );
};
