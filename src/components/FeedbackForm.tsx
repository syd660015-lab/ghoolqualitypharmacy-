import React, { useState } from 'react';
import { MessageSquare, BrainCircuit, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { cn } from '../lib/utils';

interface FeedbackFormProps {
  onAnalysisResult: (result: { sentiment: string; insights: string } | null, feedback: string) => void;
  className?: string;
}

export const FeedbackForm: React.FC<FeedbackFormProps> = ({ onAnalysisResult, className }) => {
  const [feedback, setFeedback] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeSentiment = async () => {
    if (!feedback.trim()) return;
    
    setIsAnalyzing(true);
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('API key is missing');
      }
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: feedback,
        config: { 
          systemInstruction: `You are a specialized Quality Control AI for the Arish Health Platform.
Analyze the provided patient feedback with high precision.
Output MUST be strict JSON with these keys: "sentiment" (String) and "insights" (String).

- Sentiment must be one of: "Positive", "Neutral", "Negative".
- Insights must be 1-2 concise, actionable quality improvement steps.
- If the sentiment is highly positive and requires no urgent action, provide a "Sustainability Insight" on how to maintain this level of excellence.
- If the feedback is neutral/ambiguous, identify the missing information needed for a quality audit.

YOU MUST ONLY RESPOND WITH VALID JSON.`,
          responseMimeType: "application/json" 
        }
      });
      
      const res = JSON.parse(response.text || '{}');
      const result = {
        sentiment: res.sentiment || 'Unknown',
        insights: res.insights || 'No insights available.'
      };
      onAnalysisResult(result, feedback);
    } catch (error) {
      console.error("AI Analysis failed:", error);
      onAnalysisResult({ sentiment: 'Error', insights: 'Failed to analyze feedback. Please try again.' }, feedback);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className={cn("bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-t-4 border-t-blue-600", className)}>
      <h3 className="text-sm font-bold flex items-center gap-2 mb-4">
        <MessageSquare className="text-blue-500" size={16} /> Manual Entry / Analysis Tool
      </h3>
      <textarea 
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Enter patient feedback here..."
        className="w-full h-32 p-3 text-sm rounded-lg bg-slate-50 border border-slate-200 focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none"
      />
      <button 
        onClick={analyzeSentiment}
        disabled={isAnalyzing || !feedback.trim()}
        className="mt-4 w-full bg-blue-600 text-white font-bold py-2.5 rounded-lg text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-all shadow-sm"
      >
        {isAnalyzing ? <Loader2 className="animate-spin" size={16} /> : <BrainCircuit size={16} />}
        {isAnalyzing ? 'Analyzing...' : 'Analyze Feedback Sentiment'}
      </button>
    </div>
  );
};
