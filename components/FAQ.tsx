import React, { useState } from "react";
import { faqList } from "@/data/content";
import { Plus, Minus, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-400 text-xs font-semibold mb-4">
            <span>Вопросы и ответы</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Часто задаваемые вопросы
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Если вы не нашли ответ на свой вопрос, оставьте заявку, и мы проконсультируем вас лично.
          </p>
        </div>

        <div className="space-y-4">
          {faqList.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen ? "bg-slate-950 border-blue-500/50" : "bg-slate-950/60 border-slate-800"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left group"
                >
                  <span className={`text-base font-bold transition-colors ${isOpen ? "text-blue-400" : "text-white group-hover:text-blue-300"}`}>
                    {item.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${isOpen ? "bg-blue-600 border-transparent text-white rotate-0" : "bg-slate-900 border-slate-800 text-slate-400 rotate-0"}`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-300">
                    <p className="text-sm sm:text-base text-slate-400 leading-relaxed pt-2 border-t border-slate-900">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
