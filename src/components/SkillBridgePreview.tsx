import React from "react";
import { ShieldCheck, Sparkles, GitBranch, TrendingUp, CheckCircle2 } from "lucide-react";

interface SkillBridgePreviewProps {
  compact?: boolean;
}

const SkillBridgePreview: React.FC<SkillBridgePreviewProps> = ({ compact = false }) => {
  return (
    <div className="relative w-full h-full bg-[#0a101c] overflow-hidden flex items-center justify-center p-3 sm:p-5">
      {/* Subtle studio background & ambient glows */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(18, 214, 141, 0.14), transparent 45%), radial-gradient(circle at 80% 70%, rgba(168, 85, 247, 0.14), transparent 45%)",
        }}
      />

      {/* Realistic dark-mode UI Dashboard Frame */}
      <div
        className={`relative z-10 w-full max-w-[820px] rounded-xl border border-white/10 bg-[#0d1422]/90 backdrop-blur-md shadow-2xl overflow-hidden ${
          compact ? "p-2.5 sm:p-3.5" : "p-3 sm:p-4"
        }`}
      >
        {/* Window top bar */}
        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-[10px] sm:text-xs font-mono text-slate-300/90 ml-1">
              skillbridge-ai / career-intelligence
            </span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/15 text-primary text-[10px] font-mono">
            <Sparkles className="w-3 h-3" />
            TF-IDF &amp; Skill Graph Active
          </span>
        </div>

        {/* 3-Column Realistic Dashboard Preview */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-3 items-stretch">
          {/* Left: Career Readiness & Proof-of-Work Badge */}
          <div className="col-span-5 sm:col-span-4 rounded-lg border border-white/10 bg-background/60 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Readiness
              </span>
              <span className="text-[10px] font-mono text-primary">ATS 88</span>
            </div>

            <div className="flex items-center gap-2.5 my-1.5">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0">
                <svg viewBox="0 0 48 48" className="w-full h-full -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="19"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="4.5"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="19"
                    fill="none"
                    stroke="#12d68d"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeDasharray="119.38"
                    strokeDashoffset="11"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xs sm:text-sm font-bold text-white">
                  92%
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">Full-Stack AI</div>
                <div className="text-[10px] text-slate-400 truncate">Unified Profile</div>
              </div>
            </div>

            <div className="rounded-md bg-primary/10 border border-primary/25 px-2 py-1.5 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-primary flex-shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] font-semibold text-primary truncate">
                  SKB-PROOF Verified
                </div>
                <div className="text-[9px] text-slate-400 truncate">GitHub Authenticity 96%</div>
              </div>
            </div>
          </div>

          {/* Center: Interactive Skill Graph */}
          <div className="col-span-7 sm:col-span-4 rounded-lg border border-white/10 bg-background/60 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <GitBranch className="w-3 h-3 text-primary" />
                Skill Graph
              </span>
              <span className="text-[10px] text-emerald-400 font-mono">Verified</span>
            </div>

            <svg viewBox="0 0 220 112" className="w-full h-24 sm:h-28 select-none">
              {/* Edges */}
              <path d="M 42 28 L 104 28" stroke="#12d68d" strokeWidth="1.6" strokeOpacity="0.65" />
              <path d="M 42 28 C 70 28, 74 56, 104 56" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.55" />
              <path d="M 42 84 L 104 84" stroke="#a855f7" strokeWidth="1.6" strokeOpacity="0.6" />
              <path d="M 122 28 C 150 28, 154 56, 178 56" stroke="#12d68d" strokeWidth="1.6" strokeOpacity="0.7" />
              <path d="M 122 56 L 178 56" stroke="#38bdf8" strokeWidth="1.6" strokeOpacity="0.6" />
              <path d="M 122 84 C 150 84, 154 56, 178 56" stroke="#a855f7" strokeWidth="1.6" strokeOpacity="0.6" />

              {/* Left nodes */}
              <g transform="translate(8, 16)">
                <rect width="58" height="22" rx="6" fill="#0f1b24" stroke="#12d68d" strokeWidth="1.2" />
                <text x="29" y="14" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="Space Mono, monospace">
                  Python
                </text>
              </g>
              <g transform="translate(8, 73)">
                <rect width="58" height="22" rx="6" fill="#0f1b24" stroke="#a855f7" strokeWidth="1.2" />
                <text x="29" y="14" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="Space Mono, monospace">
                  Angular
                </text>
              </g>

              {/* Middle nodes */}
              <g transform="translate(82, 16)">
                <rect width="60" height="22" rx="6" fill="#0f1b24" stroke="#12d68d" strokeWidth="1.2" />
                <text x="30" y="14" textAnchor="middle" fill="#12d68d" fontSize="8.5" fontFamily="Space Mono, monospace">
                  FastAPI
                </text>
              </g>
              <g transform="translate(82, 45)">
                <rect width="60" height="22" rx="6" fill="#0f1b24" stroke="#38bdf8" strokeWidth="1.2" />
                <text x="30" y="14" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontFamily="Space Mono, monospace">
                  MySQL
                </text>
              </g>
              <g transform="translate(82, 73)">
                <rect width="60" height="22" rx="6" fill="#0f1b24" stroke="#a855f7" strokeWidth="1.2" />
                <text x="30" y="14" textAnchor="middle" fill="#d8b4fe" fontSize="8.5" fontFamily="Space Mono, monospace">
                  Scikit
                </text>
              </g>

              {/* Right Target Node */}
              <g transform="translate(158, 39)">
                <rect width="56" height="34" rx="8" fill="#102420" stroke="#12d68d" strokeWidth="1.5" />
                <text x="28" y="15" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">
                  Role Fit
                </text>
                <text x="28" y="27" textAnchor="middle" fill="#12d68d" fontSize="9" fontWeight="700" fontFamily="Space Mono, monospace">
                  96%
                </text>
              </g>
            </svg>
          </div>

          {/* Right: Opportunity Match & Trajectory */}
          <div className="hidden sm:flex sm:col-span-4 rounded-lg border border-white/10 bg-background/60 p-2.5 flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-accent" />
                AI Matcher
              </span>
              <span className="text-[10px] font-mono text-primary">Cosine Sim</span>
            </div>

            <div className="space-y-1.5 my-1">
              <div className="rounded-md bg-white/[0.03] border border-white/10 p-1.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-white">
                  <span className="truncate">ML Engineer Match</span>
                  <span className="text-primary font-mono">96%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 mt-1 overflow-hidden">
                  <div className="h-full w-[96%] bg-gradient-to-r from-primary to-cyan-400 rounded-full" />
                </div>
              </div>

              <div className="rounded-md bg-white/[0.03] border border-white/10 p-1.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-white">
                  <span className="truncate">Mentor Compatibility</span>
                  <span className="text-purple-300 font-mono">94%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 mt-1 overflow-hidden">
                  <div className="h-full w-[94%] bg-gradient-to-r from-purple-400 to-primary rounded-full" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-slate-300">
              <CheckCircle2 className="w-3 h-3 text-primary flex-shrink-0" />
              <span className="truncate">Skill Gap: Docker &amp; LLMs tracked</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillBridgePreview;
