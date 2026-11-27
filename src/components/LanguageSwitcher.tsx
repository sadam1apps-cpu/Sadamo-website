import {Globe} from 'lucide-react';
import {Language} from '../data/companyData';

interface LanguageSwitcherProps {
  lang: Language;
  onChange: (lang: Language) => void;
  variant?: 'dark' | 'light';
}

export function LanguageSwitcher({
  lang,
  onChange,
  variant = 'dark',
}: LanguageSwitcherProps) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`inline-flex items-center gap-1 p-1 rounded-lg border shrink-0 ${
        isDark
          ? 'bg-slate-900 border-slate-800'
          : 'bg-slate-100 border-slate-200'
      }`}
      role="group"
      aria-label="Language selector"
    >
      <Globe
        className={`w-3.5 h-3.5 ml-1.5 mr-0.5 shrink-0 ${
          isDark ? 'text-slate-400' : 'text-slate-500'
        }`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1 min-h-[28px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          lang === 'en'
            ? isDark
              ? 'bg-sky-400 text-slate-950'
              : 'bg-white text-slate-900 shadow-sm'
            : isDark
              ? 'text-slate-300 hover:text-white'
              : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('pt')}
        aria-pressed={lang === 'pt'}
        className={`px-2.5 py-1 min-h-[28px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          lang === 'pt'
            ? isDark
              ? 'bg-sky-400 text-slate-950'
              : 'bg-white text-slate-900 shadow-sm'
            : isDark
              ? 'text-slate-300 hover:text-white'
              : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        PT
      </button>
    </div>
  );
}
