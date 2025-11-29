import React from 'react';
import { MatchResult, Profile } from '../types';
import CompatibilityChart from './CompatibilityChart';
import { CheckCircle2, XCircle, Lightbulb, TrendingUp, Microscope, ListChecks, User, ArrowLeft } from 'lucide-react';

interface AnalysisResultProps {
  result: MatchResult;
  user: Profile;
  candidate: Profile;
  onReset: () => void;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, user, candidate, onReset }) => {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600';
    if (score >= 70) return 'text-blue-600';
    if (score >= 50) return 'text-amber-500';
    return 'text-rose-600';
  };
  
  const getScoreBorder = (score: number) => {
    if (score >= 85) return 'border-emerald-500';
    if (score >= 70) return 'border-blue-500';
    if (score >= 50) return 'border-amber-500';
    return 'border-rose-500';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up pb-10">
      
      <button 
          onClick={onReset}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-medium transition-colors mb-2"
        >
          <ArrowLeft size={16} /> Back to Profiles
      </button>

      {/* Split Header */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="flex flex-col md:flex-row">
           {/* Left: User Identity (Red) */}
           <div className="bg-rose-50 p-6 flex-1 border-b md:border-b-0 md:border-r border-rose-100 flex items-center gap-4 justify-center md:justify-start">
              <div className="p-3 bg-rose-200 rounded-full text-rose-700">
                <User size={24} />
              </div>
              <div className="text-left">
                 <span className="block text-xs font-bold text-rose-400 uppercase tracking-wider">The User</span>
                 <h3 className="text-xl font-bold text-rose-900">{user.name}</h3>
              </div>
           </div>
           
           {/* Center: Score (Neutral/High Contrast) */}
           <div className="bg-white p-6 flex items-center justify-center relative z-10 shadow-sm md:shadow-none">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center border-4 ${getScoreBorder(result.overallScore)} bg-white shadow-inner`}>
                  <div className="text-center">
                    <span className={`text-3xl font-bold ${getScoreColor(result.overallScore)}`}>{result.overallScore}</span>
                    <span className="block text-[10px] font-bold uppercase text-slate-400">%</span>
                  </div>
              </div>
           </div>

           {/* Right: Candidate Identity (Green) */}
           <div className="bg-emerald-50 p-6 flex-1 border-t md:border-t-0 md:border-l border-emerald-100 flex items-center gap-4 justify-center md:justify-end text-right">
              <div className="text-right">
                 <span className="block text-xs font-bold text-emerald-400 uppercase tracking-wider">The Match</span>
                 <h3 className="text-xl font-bold text-emerald-900">{candidate.name}</h3>
              </div>
              <div className="p-3 bg-emerald-200 rounded-full text-emerald-700">
                <User size={24} />
              </div>
           </div>
        </div>
        
        {/* Summary Footer */}
        <div className="bg-slate-50 p-8 border-t border-slate-100 text-center">
             <h3 className="text-lg font-bold text-slate-800 mb-2">Verdict</h3>
             <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">{result.summary}</p>
        </div>
      </div>

      {/* Main Grid: Pros, Cons, Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Pros & Cons */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <div>
            <h4 className="flex items-center gap-2 text-lg font-bold text-emerald-700 mb-3">
              <CheckCircle2 className="fill-emerald-100 text-emerald-600" /> Key Strengths
            </h4>
            <ul className="space-y-2">
              {result.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-700 text-sm">
                  <span className="text-emerald-500 mt-1">•</span> {pro}
                </li>
              ))}
            </ul>
          </div>
          <div className="h-px bg-slate-100"></div>
          <div>
            <h4 className="flex items-center gap-2 text-lg font-bold text-rose-700 mb-3">
              <XCircle className="fill-rose-100 text-rose-600" /> Potential Challenges
            </h4>
            <ul className="space-y-2">
              {result.cons.map((con, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-700 text-sm">
                  <span className="text-rose-500 mt-1">•</span> {con}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Chart Area */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
           <h4 className="text-lg font-bold text-slate-800 mb-4 text-center">Compatibility Dimensions</h4>
           <div className="flex-grow">
             <CompatibilityChart data={result.dimensions} />
           </div>
        </div>
      </div>

      {/* Actionable Advice & Improvements */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h4 className="flex items-center gap-2 text-xl font-bold text-slate-800 mb-6">
          <TrendingUp className="text-blue-500" /> How to Improve Probability
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="space-y-3">
              <h5 className="font-semibold text-slate-700 flex items-center gap-2">
                <Lightbulb size={16} className="text-amber-500"/> Core Advice
              </h5>
              <p className="text-slate-600 text-sm leading-relaxed">{result.advice}</p>
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase text-slate-400 mb-1">Long Term Outlook</p>
                <p className="text-slate-700 text-sm font-medium">{result.longTermPotential}</p>
              </div>
           </div>
           
           <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <h5 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
                 Action Plan
              </h5>
              <ul className="space-y-3">
                {result.improvementTips.map((tip, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-slate-700">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold">
                      {idx + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
           </div>
        </div>
      </div>

      {/* Future Compatibility Tests */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
         <div className="mb-6">
            <h4 className="flex items-center gap-2 text-xl font-bold text-slate-800">
              <ListChecks className="text-purple-500" /> Compatibility "Stress Tests"
            </h4>
            <p className="text-slate-500 text-sm mt-1">
              Real-world milestones to verify if you will get a good probability of success over time.
            </p>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.compatibilityTests.map((test, idx) => (
              <div key={idx} className="bg-slate-50 rounded-xl p-5 border border-slate-200 flex flex-col h-full hover:border-slate-300 transition-colors">
                <h5 className="font-bold text-slate-800 mb-2 flex items-start gap-2">
                  <Microscope size={18} className="text-purple-500 mt-1 flex-shrink-0" />
                  {test.name}
                </h5>
                <p className="text-xs text-slate-600 mb-3 flex-grow">{test.description}</p>
                <div className="pt-3 border-t border-slate-200 mt-auto">
                   <span className="text-xs font-bold text-purple-700 uppercase block mb-1">What to observe:</span>
                   <p className="text-xs text-purple-900 bg-purple-50 p-2 rounded">{test.whatToLookFor}</p>
                </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default AnalysisResult;
