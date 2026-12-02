import React from "react";
import { servicesList } from "@/data/content";
import { Check, ArrowRight, Sparkles, Clock, Tag } from "lucide-react";

interface ServicesProps {
  onOpenModal: (service: string) => void;
}

export default function Services({ onOpenModal }: ServicesProps) {
  const repairServices = servicesList.filter((s) => s.category === "repair");
  const threeDService = servicesList.find((s) => s.category === "3d");

  return (
    <section id="services" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-400 text-xs font-semibold mb-4">
            <span>Профессиональные услуги</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Ремонт под ключ и инженерные решения с 3D-контролем
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Каждое направление выполняется по строгим стандартам ГОСТ и СНиП с поэтапным контролем и гарантией 2 года.
          </p>
        </div>

        {/* Repair Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {repairServices.map((service) => (
            <div
              key={service.id}
              className={`relative rounded-3xl bg-slate-900/80 border p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                service.popular
                  ? "border-blue-500/60 shadow-blue-500/10 shadow-xl bg-gradient-to-b from-slate-900 to-slate-900/90"
                  : "border-slate-800 hover:border-slate-700"
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3.5 right-6 px-4 py-1 rounded-full bg-blue-600 text-white text-xs font-bold uppercase tracking-wider shadow-md">
                  Хит заказов + 3D в подарок
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-slate-950 text-blue-400 border border-slate-800">
                    {service.duration}
                  </span>
                  <span className="text-lg font-bold text-white">
                    {service.price}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                  {service.desc}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-300">
                      <div className="w-5 h-5 rounded-full bg-blue-950 border border-blue-800/60 flex items-center justify-center text-blue-400 flex-shrink-0">
                        <Check size={12} />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenModal(service.title)}
                className="w-full py-3.5 px-4 rounded-xl bg-slate-950 hover:bg-blue-600 text-slate-200 hover:text-white font-semibold text-sm border border-slate-800 hover:border-transparent flex items-center justify-center gap-2 transition-all group"
              >
                <span>Рассчитать стоимость</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* 3D Service Banner Card */}
        {threeDService && (
          <div className="rounded-3xl bg-gradient-to-r from-blue-950/80 via-indigo-950/60 to-slate-900 border border-blue-500/40 p-8 sm:p-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900/60 border border-blue-700/50 text-blue-300 text-xs font-semibold mb-4">
                  <Sparkles size={14} className="text-blue-300" />
                  <span>Отдельная услуга и суперсила АМПЕР</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-4">
                  {threeDService.title}
                </h3>
                <p className="text-slate-300 text-base max-w-2xl mb-6 leading-relaxed">
                  {threeDService.desc}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {threeDService.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-200 bg-slate-950/40 px-3.5 py-2 rounded-xl border border-slate-800">
                      <Check size={14} className="text-blue-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
                <div className="text-xl font-bold text-white mb-4">{threeDService.price}</div>
                <button
                  onClick={() => onOpenModal(threeDService.title)}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <Sparkles size={16} />
                  <span>Заказать 3D-визуализацию</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
