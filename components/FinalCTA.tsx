import React from "react";
import { brandConfig } from "@/data/content";
import { Calculator, Sparkles, MessageCircle, ArrowRight, Phone } from "lucide-react";

interface FinalCTAProps {
  onOpenModal: (service?: string) => void;
}

export default function FinalCTA({ onOpenModal }: FinalCTAProps) {
  return (
    <section id="contacts" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-[3rem] bg-gradient-to-br from-slate-900 via-slate-900 to-blue-900/40 border border-slate-800 p-8 sm:p-16 text-center shadow-2xl relative overflow-hidden">

          <div className="max-w-3xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-400 text-xs font-semibold mb-6">
              <Sparkles size={14} />
              <span>Ваш проект начинается здесь</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-8">
              Получите расчёт ремонта или <span className="text-blue-400">3D-визуализацию</span> за 10 минут
            </h2>

            <p className="text-lg sm:text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Мы на связи ежедневно. Оставьте заявку, и наши инженеры помогут определиться с форматом работ и бюджетом.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button
                onClick={() => onOpenModal("Ремонт под ключ")}
                className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg shadow-2xl shadow-blue-600/40 transition-all transform active:scale-95 flex items-center justify-center gap-3"
              >
                <Calculator size={24} />
                <span>Получить расчёт ремонта</span>
              </button>

              <div className="flex flex-col items-center sm:items-start gap-4">
                <a
                  href={`tel:${brandConfig.phoneClean}`}
                  className="flex items-center gap-3 text-white hover:text-blue-400 font-black text-xl transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-blue-400">
                    <Phone size={20} />
                  </div>
                  <span>{brandConfig.phone}</span>
                </a>
                <button
                  onClick={() => onOpenModal("3D-визуализация")}
                  className="text-slate-400 hover:text-white text-sm font-semibold underline underline-offset-4 transition-colors"
                >
                  Нужна только 3D-визуализация?
                </button>
              </div>
            </div>

            {/* Messenger Links */}
            <div className="mt-16 pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-8">
              <a
                href={brandConfig.telegram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-slate-400 hover:text-blue-400 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center">
                  <MessageCircle size={18} />
                </div>
                <span className="text-sm font-semibold">Написать в Telegram</span>
              </a>
              <a
                href={brandConfig.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center">
                  <MessageCircle size={18} />
                </div>
                <span className="text-sm font-semibold">Написать в WhatsApp</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
