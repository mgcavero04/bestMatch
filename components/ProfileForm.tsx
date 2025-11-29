import React from 'react';
import { Profile } from '../types';
import { User, Heart, Briefcase, BookOpen, Target, Users, AlertTriangle, Coffee } from 'lucide-react';

interface ProfileFormProps {
  title: string;
  profile: Profile;
  onChange: (field: keyof Profile, value: string) => void;
  theme: 'rose' | 'emerald';
}

const ProfileForm: React.FC<ProfileFormProps> = ({ title, profile, onChange, theme }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    onChange(e.target.name as keyof Profile, e.target.value);
  };

  // Define theme-specific classes explicitly to ensure Tailwind picks them up
  const themeClasses = {
    rose: {
      iconBg: 'bg-rose-600',
      title: 'text-rose-900',
      border: 'border-rose-100',
      focusRing: 'focus:ring-rose-200',
      focusBorder: 'focus:border-rose-400',
      label: 'text-rose-700/80',
      iconColor: 'text-rose-400',
    },
    emerald: {
      iconBg: 'bg-emerald-600',
      title: 'text-emerald-900',
      border: 'border-emerald-100',
      focusRing: 'focus:ring-emerald-200',
      focusBorder: 'focus:border-emerald-400',
      label: 'text-emerald-700/80',
      iconColor: 'text-emerald-500',
    }
  };

  const t = themeClasses[theme];

  return (
    <div className={`bg-white p-6 rounded-2xl shadow-lg border-t-4 ${theme === 'rose' ? 'border-t-rose-500' : 'border-t-emerald-500'} ${t.border} h-full`}>
      <div className={`flex items-center gap-3 mb-6 pb-4 border-b ${t.border}`}>
        <div className={`p-2 rounded-lg ${t.iconBg} text-white shadow-md`}>
          <User size={24} />
        </div>
        <h2 className={`text-xl font-bold ${t.title}`}>{title}</h2>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={`block text-sm font-bold ${t.label} mb-1`}>Name / Alias</label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              className={`w-full px-4 py-2 rounded-lg border border-slate-200 outline-none transition-all ${t.focusRing} ${t.focusBorder} focus:ring-2`}
              placeholder="e.g. Alex"
            />
          </div>
          <div>
            <label className={`block text-sm font-bold ${t.label} mb-1`}>Age</label>
            <input
              type="text"
              name="age"
              value={profile.age}
              onChange={handleChange}
              className={`w-full px-4 py-2 rounded-lg border border-slate-200 outline-none transition-all ${t.focusRing} ${t.focusBorder} focus:ring-2`}
              placeholder="e.g. 28"
            />
          </div>
        </div>

        <div>
           <label className={`block text-sm font-bold ${t.label} mb-1`}>Occupation & Background</label>
           <div className="relative">
             <Briefcase className={`absolute top-3 left-3 ${t.iconColor}`} size={16} />
             <input
                type="text"
                name="occupation"
                value={profile.occupation}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 outline-none transition-all ${t.focusRing} ${t.focusBorder} focus:ring-2`}
                placeholder="Job title, education field..."
             />
           </div>
        </div>

        <div>
          <label className={`block text-sm font-bold ${t.label} mb-1 flex items-center gap-2`}>
            <Heart size={14} className={t.iconColor} /> Values & Beliefs
          </label>
          <textarea
            name="valuesAndBeliefs"
            value={profile.valuesAndBeliefs}
            onChange={handleChange}
            rows={3}
            className={`w-full px-4 py-2 rounded-lg border border-slate-200 outline-none transition-all resize-none ${t.focusRing} ${t.focusBorder} focus:ring-2`}
            placeholder="Religion, political views, core moral values..."
          />
        </div>

        <div>
          <label className={`block text-sm font-bold ${t.label} mb-1 flex items-center gap-2`}>
            <Target size={14} className={t.iconColor} /> Life Goals & Ambitions
          </label>
          <textarea
            name="lifeGoals"
            value={profile.lifeGoals}
            onChange={handleChange}
            rows={2}
            className={`w-full px-4 py-2 rounded-lg border border-slate-200 outline-none transition-all resize-none ${t.focusRing} ${t.focusBorder} focus:ring-2`}
            placeholder="Career goals, family planning (kids?), travel..."
          />
        </div>

        <div>
          <label className={`block text-sm font-bold ${t.label} mb-1 flex items-center gap-2`}>
            <BookOpen size={14} className={t.iconColor} /> Hobbies & Interests
          </label>
          <textarea
            name="hobbies"
            value={profile.hobbies}
            onChange={handleChange}
            rows={2}
            className={`w-full px-4 py-2 rounded-lg border border-slate-200 outline-none transition-all resize-none ${t.focusRing} ${t.focusBorder} focus:ring-2`}
            placeholder="Weekend activities, passions, sports..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
              <label className={`block text-sm font-bold ${t.label} mb-1 flex items-center gap-2`}>
                <Coffee size={14} className={t.iconColor} /> Habits
              </label>
              <input
                type="text"
                name="habitsAndLifestyle"
                value={profile.habitsAndLifestyle}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg border border-slate-200 outline-none transition-all ${t.focusRing} ${t.focusBorder} focus:ring-2`}
                placeholder="Smoking, drinking, early bird..."
              />
            </div>
            <div>
              <label className={`block text-sm font-bold ${t.label} mb-1 flex items-center gap-2`}>
                <Users size={14} className={t.iconColor} /> Family
              </label>
              <input
                type="text"
                name="familyBackground"
                value={profile.familyBackground}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg border border-slate-200 outline-none transition-all ${t.focusRing} ${t.focusBorder} focus:ring-2`}
                placeholder="Close to family? Siblings?"
              />
            </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-500 mb-1 flex items-center gap-2">
            <AlertTriangle size={14} className="text-amber-500" /> Dealbreakers
          </label>
          <input
            type="text"
            name="dealbreakers"
            value={profile.dealbreakers}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-slate-400 focus:border-slate-500 outline-none transition-all bg-slate-50"
            placeholder="What you absolutely cannot tolerate..."
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileForm;
