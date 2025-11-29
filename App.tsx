import React, { useState } from 'react';
import { INITIAL_PROFILE, Profile, MatchResult } from './types';
import ProfileForm from './components/ProfileForm';
import AnalysisResult from './components/AnalysisResult';
import { analyzeCompatibility } from './services/gemini';
import { Sparkles, Loader2, RefreshCw, Puzzle } from 'lucide-react';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<Profile>(INITIAL_PROFILE);
  const [candidateProfile, setCandidateProfile] = useState<Profile>(INITIAL_PROFILE);
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUserChange = (field: keyof Profile, value: string) => {
    setUserProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleCandidateChange = (field: keyof Profile, value: string) => {
    setCandidateProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleAnalyze = async () => {
    if (!userProfile.name || !candidateProfile.name) {
      setError("Please at least provide names for both individuals.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeCompatibility(userProfile, candidateProfile);
      setMatchResult(result);
    } catch (err) {
      console.error(err);
      setError("Failed to generate analysis. Please try again later or check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMatchResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDemoFill = () => {
    setUserProfile({
      name: "Sarah",
      age: "29",
      gender: "Female",
      occupation: "Graphic Designer",
      hobbies: "Painting, Hiking, Indie concerts, Yoga",
      valuesAndBeliefs: "Agnostic but spiritual. Values creativity, freedom, and empathy. Liberal politics.",
      lifeGoals: "Want to open my own studio someday. Definitely want kids in 3-5 years. Travel to Japan.",
      familyBackground: "Close with mom, parents divorced. Value sunday dinners.",
      dealbreakers: "Arrogance, poor hygiene, doesn't like animals.",
      habitsAndLifestyle: "Vegetarian, social drinker, night owl."
    });
    setCandidateProfile({
      name: "Mike",
      age: "31",
      gender: "Male",
      occupation: "Software Engineer",
      hobbies: "Gaming, Cycling, Cooking, 3D Printing",
      valuesAndBeliefs: "Atheist. Values logic, stability, and loyalty. Moderate politics.",
      lifeGoals: "Retire early (FIRE movement). Maybe one kid. Build a smart home.",
      familyBackground: "Large close-knit family. 3 siblings.",
      dealbreakers: "Financial irresponsibility, drama, smoking.",
      habitsAndLifestyle: "Omnivore, barely drinks, early riser."
    });
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-800 pb-20 font-sans">
      {/* Navbar */}
      <nav className="bg-white/90 backdrop-blur-sm border-b border-slate-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 flex items-center justify-center">
              {/* Red Piece */}
              <Puzzle 
                className="absolute top-0 left-0 text-rose-500 drop-shadow-sm z-10" 
                size={22} 
                fill="currentColor" 
                fillOpacity={0.2} 
                strokeWidth={2.5}
              />
              {/* Green Piece - rotated to look like a match */}
              <Puzzle 
                className="absolute bottom-0 right-0 text-emerald-500 drop-shadow-sm" 
                size={22} 
                fill="currentColor" 
                fillOpacity={0.2} 
                strokeWidth={2.5}
                style={{ transform: 'rotate(180deg)' }}
              />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">BestMatch</span>
          </div>
          {!matchResult && (
             <button onClick={handleDemoFill} className="text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1">
               <RefreshCw size={14} /> Demo Data
             </button>
          )}
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 pt-10">
        {!matchResult ? (
          <div className="animate-fade-in">
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <h1 className="text-4xl font-extrabold mb-4 text-slate-900 leading-tight drop-shadow-sm">
                Find out if you're <span className="text-rose-600">meant</span> <span className="text-slate-400">&</span> <span className="text-emerald-600">to be</span>.
              </h1>
              <p className="text-slate-600 text-lg font-medium">
                Compare your profiles with deep psychological analysis.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 relative">
               {/* Decorative separator for large screens */}
               <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full items-center justify-center shadow-lg border border-slate-100 z-10 font-bold text-slate-300">
                 VS
               </div>

              <ProfileForm 
                title="Your Profile" 
                profile={userProfile} 
                onChange={handleUserChange}
                theme="rose"
              />
              <ProfileForm 
                title="Partner Profile" 
                profile={candidateProfile} 
                onChange={handleCandidateChange}
                theme="emerald"
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-8 text-center border border-red-100 font-medium">
                {error}
              </div>
            )}

            <div className="text-center pb-20">
              <button
                onClick={handleAnalyze}
                disabled={isLoading}
                className={`
                  group relative inline-flex items-center justify-center gap-3 px-10 py-4 
                  bg-slate-900 text-white font-bold text-lg rounded-full 
                  shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1
                  disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none
                  overflow-hidden
                `}
              >
                {/* Subtle gradient border effect via inset box shadow or simpler bg */}
                <div className="absolute inset-0 bg-gradient-to-r from-rose-900 via-slate-900 to-emerald-900 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <span className="relative flex items-center gap-3">
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" /> Analyzing Compatibility...
                    </>
                  ) : (
                    <>
                      <Sparkles className="text-rose-400 group-hover:animate-pulse" /> 
                      Calculate Match
                      <Sparkles className="text-emerald-400 group-hover:animate-pulse" /> 
                    </>
                  )}
                </span>
              </button>
              <p className="mt-4 text-sm text-slate-500 font-medium">
                Powered by Gemini AI • Private & Secure
              </p>
            </div>
          </div>
        ) : (
          <AnalysisResult 
            result={matchResult} 
            user={userProfile} 
            candidate={candidateProfile}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
};

export default App;