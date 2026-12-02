import React from "react";
import { workflowSteps } from "@/data/content";
import { Sparkles, CheckCircle2 } from "lucide-react";

export default function Process() {
  return (
    <section id="process" className="py-24 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-400 text-xs font-semibold mb-4">
            <span>Прозрачный алгоритм</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Как мы работаем: от заявки до идеального новоселья
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Мы встроили фотореалистичную 3D-визуализацию прямо в процесс ремонта, чтобы вы полностью контролировали результат на каждом этапе.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workflowSteps.map((item, index) => (
            <div
              key={item.step}
              className={`relative rounded-3xl p-8 flex flex-col justify-between border transition-all duration-300 hover:-translate-y-1 ${
                index === 2
                  ? "bg-gradient-to-b from-blue-950/90 to-slate-950 border-blue-500/60 shadow-xl shadow-blue-500/10"
                  : "bg-slate-950/80 border-slate-800 hover:border-slate-700"
              }`}
            >
              {index === 2 && (
                <div className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                  <Sparkles size={12} />
                  <span>Ключевой этап 3D</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl sm:text-4xl font-black text-blue-500/40 font-mono">
                    {item.step}
                  </span>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <span>{item.title}</span>
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-900 flex items-center gap-2 text-xs text-slate-500">
                <CheckCircle2 size={14} className="text-blue-500" />
                <span>Гарантия выполнения по договору</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
