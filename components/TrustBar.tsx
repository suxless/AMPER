import React from "react";
import { trustBadges } from "@/data/content";
import { Sparkles, ShieldCheck, Clock, Camera } from "lucide-react";

export default function TrustBar() {
  const iconMap: Record<string, React.ReactNode> = {
    "3d": <Sparkles className="text-blue-400" size={24} />,
    "estimate": <ShieldCheck className="text-blue-400" size={24} />,
    "warranty": <Clock className="text-blue-400" size={24} />,
    "report": <Camera className="text-blue-400" size={24} />,
  };

  return (
    <section className="py-12 bg-slate-900 border-y border-slate-800 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustBadges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-center gap-4 p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 hover:border-blue-500/40 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-950/80 border border-blue-800/60 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                {iconMap[badge.id]}
              </div>
              <div>
                <h3 className="text-white font-bold text-sm mb-0.5">{badge.title}</h3>
                <p className="text-xs text-slate-400">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
