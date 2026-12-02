import React from "react";
import { benefitsList } from "@/data/content";
import { Box, ShieldCheck, Clock, Camera, UserCheck, Sparkles } from "lucide-react";

export default function Benefits() {
  const iconMap: Record<string, React.ReactNode> = {
    Box: <Box className="text-blue-400" size={24} />,
    ShieldCheck: <ShieldCheck className="text-blue-400" size={24} />,
    Clock: <Clock className="text-blue-400" size={24} />,
    Camera: <Camera className="text-blue-400" size={24} />,
    UserCheck: <UserCheck className="text-blue-400" size={24} />,
    Sparkles: <Sparkles className="text-blue-400" size={24} />,
  };

  return (
    <section className="py-24 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-400 text-xs font-semibold mb-4">
            <span>Почему выбирают АМПЕР</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Решаем главные страхи заказчиков ремонта
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Забудьте о скрытых доплатах, сорванных сроках и переделках. Наша система гарантирует предсказуемый результат.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefitsList.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/40 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-950/80 border border-blue-800/60 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {iconMap[item.icon] || <Sparkles className="text-blue-400" size={24} />}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-900 flex items-center justify-between text-xs text-slate-500">
                <span>Стандарт АМПЕР</span>
                <span className="text-blue-400 font-semibold">100% контроль</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
