import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { Heart, MessageSquare, Star, Send, BrainCircuit, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { FeedbackForm } from './FeedbackForm';

export const PatientExperience = () => {
  const [analysisResult, setAnalysisResult] = useState<{ sentiment: string; insights: string } | null>(null);
  const [lastFeedback, setLastFeedback] = useState('');

  const handleAnalysisResult = (result: { sentiment: string; insights: string } | null, feedback: string) => {
    setAnalysisResult(result);
    setLastFeedback(feedback);
  };

  return (
    <div className="space-y-5">
      <div className="bg-slate-900 text-white p-8 rounded-lg shadow-xl border border-slate-800">
        <h1 className="text-2xl font-bold mb-1">Patient Experience Hub</h1>
        <p className="text-slate-400 text-xs font-medium max-w-2xl">Use digital sentiment analysis to transform simple feedback into strategic quality improvements.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-t-4 border-t-amber-500">
            <h3 className="text-sm font-bold flex items-center gap-2 mb-6">
              <Star className="text-amber-500 fill-amber-500" size={16} /> Station QR Code
            </h3>
            <div className="flex flex-col items-center gap-4">
              <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-inner">
                <QRCode value="https://quality-tech.health/feedback/station-01" size={140} />
              </div>
              <p className="text-center text-[11px] text-slate-500 leading-relaxed font-medium">
                Place this QR Code in <strong>Wait Areas</strong> and <strong>Consultation Rooms</strong> to collect instant feedback.
              </p>
              <button className="text-blue-600 font-bold uppercase text-[10px] tracking-widest hover:underline">Download Print Format</button>
            </div>
          </div>

          <FeedbackForm onAnalysisResult={handleAnalysisResult} />
        </div>

        <div className="space-y-5 h-full">
          <AnimatePresence mode="wait">
            {analysisResult ? (
              <motion.div 
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("p-6 rounded-lg border-2 shadow-sm h-full flex flex-col transition-colors",
                  analysisResult.sentiment === 'Positive' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' :
                  analysisResult.sentiment === 'Negative' ? 'bg-rose-50 border-rose-200 text-rose-900' :
                  'bg-slate-50 border-slate-200 text-slate-900'
                )}
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-sm uppercase tracking-widest">AI Analysis Result</h3>
                  <span className={cn("px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest shadow-sm",
                    analysisResult.sentiment === 'Positive' ? 'bg-emerald-500 text-white' :
                    analysisResult.sentiment === 'Negative' ? 'bg-rose-500 text-white' : 'bg-slate-900 text-white'
                  )}>
                    {analysisResult.sentiment}
                  </span>
                </div>
                <div className="space-y-5 flex-1">
                  <div className="bg-white/40 p-4 rounded-lg border border-current opacity-60">
                    <p className="text-xs italic font-medium">"{lastFeedback}"</p>
                  </div>
                  <div className="not-italic">
                    <h4 className="font-bold text-xs uppercase tracking-widest mb-2 opacity-80">
                       Actionable Insights
                    </h4>
                    <p className="text-sm leading-relaxed font-bold">{analysisResult.insights}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setAnalysisResult(null)}
                  className="mt-6 text-[10px] uppercase font-black tracking-widest opacity-60 hover:opacity-100 transition-opacity text-center underline"
                >
                  Analyze another
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full bg-slate-50 rounded-lg border border-dashed border-slate-300 flex flex-col items-center justify-center p-8 text-center text-slate-400 min-h-[300px]"
              >
                <BrainCircuit size={40} className="mb-4 opacity-10" />
                <h3 className="font-bold text-xs text-slate-600 uppercase tracking-widest mb-1">Analysis Panel</h3>
                <p className="text-[11px] font-medium max-w-[240px]">Input patient feedback on the left to see the AI power in action. It will detect sentiment and suggest quality improvements automatically.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-t-4 border-t-indigo-600">
        <h3 className="font-bold text-sm mb-6 flex items-center justify-between">
          <span>Sentiment Distribution</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-widest">Last 30 Days</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <h4 className="text-emerald-600 font-black text-lg">78% Positive</h4>
            </div>
            <div className="gauge-container h-1.5">
              <div className="gauge-fill bg-emerald-500" style={{ width: '78%' }} />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <h4 className="text-amber-600 font-black text-lg">15% Neutral</h4>
            </div>
            <div className="gauge-container h-1.5">
              <div className="gauge-fill bg-amber-500" style={{ width: '15%' }} />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <h4 className="text-rose-600 font-black text-lg">7% Negative</h4>
            </div>
            <div className="gauge-container h-1.5">
              <div className="gauge-fill bg-rose-500" style={{ width: '7%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>

  );
};
