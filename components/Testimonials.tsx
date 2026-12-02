import React from "react";
import { testimonialsList } from "@/data/content";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-950 border-t border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-400 text-xs font-semibold mb-4">
            <span>Отзывы клиентов</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Что говорят те, кто уже доверил нам свой ремонт и 3D-проекты
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Реальные истории наших клиентов из Москвы и Московской области.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonialsList.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between relative shadow-xl"
            >
              <div className="absolute top-6 right-8 text-blue-500/10">
                <Quote size={60} />
              </div>

              <div className="relative z-10 mb-8">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  &ldquo;{item.text}&rdquo;
                </p>
                <div className="inline-block px-3 py-1 rounded-lg bg-blue-950/80 text-blue-400 text-xs font-semibold border border-blue-800/60">
                  {item.service}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80 relative z-10">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <h4 className="text-white font-bold text-sm">{item.name}</h4>
                  <p className="text-xs text-slate-400">{item.location} • {item.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
