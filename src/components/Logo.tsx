import React from 'react';

export const Logo: React.FC<{ className?: string, dark?: boolean }> = ({ className = "", dark = false }) => (
  <div className={`flex items-center gap-3 group cursor-pointer ${className}`}>
    <div className="relative shrink-0">
      <div className={`
        relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-500
        group-hover:rotate-[5deg] group-hover:scale-105 shadow-md
        ${dark ? 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700' : 'bg-gradient-to-br from-slate-900 to-blue-950'}
      `}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={`w-7 h-7 ${dark ? 'text-white' : 'text-slate-100'}`}
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3v18M6 7l6-2 6 2M6 7l-2 8h4l-2-8zM18 7l-2 8h4l-2-8z" />
          <path d="M12 21l-2-2h4l-2 2z" />
          <circle cx="12" cy="5" r="1" fill="currentColor" />
        </svg>
      </div>
    </div>

    <div className="flex flex-col items-end">
      <div className="flex items-center">
        <div className="h-9 flex items-center">
          <svg viewBox="0 0 55 40" className="h-full w-auto overflow-visible" xmlns="http://www.w3.org/2000/svg">
            <text
              x="0"
              y="22"
              fill={dark ? "white" : "#0f172a"}
              fontFamily="'Playfair Display', serif"
              fontSize="28"
              fontWeight="800"
              fontStyle="italic"
            >
              D
            </text>
            <text
              x="16"
              y="32"
              fill={dark ? "white" : "#0f172a"}
              fontFamily="'Playfair Display', serif"
              fontSize="28"
              fontWeight="800"
              fontStyle="italic"
            >
              Z
            </text>
          </svg>
        </div>
        <span className={`text-2xl font-light tracking-tighter ml-1 self-center ${dark ? 'text-slate-200' : 'text-slate-900'}`}>
          LEGAL
        </span>
      </div>
      <div className="flex items-center gap-1.5 -mt-1.5 w-full justify-end">
        <div className={`h-[1px] flex-grow max-w-[15px] ${dark ? 'bg-white/20' : 'bg-slate-900/20'}`}></div>
        <span className={`text-[9px] font-bold uppercase tracking-[0.35em] ${dark ? 'text-slate-400' : 'text-blue-600'}`}>
          Asesoría
        </span>
      </div>
    </div>
  </div>
);
