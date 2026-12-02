import React, { useState } from "react";
import { brandConfig } from "@/data/content";
import { Calculator, ArrowRight, Shield, CheckCircle2, Sparkles, Phone, Send } from "lucide-react";

interface HeroProps {
  onOpenModal: (service?: string) => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [serviceType, setServiceType] = useState("Ремонт под ключ");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 6) {
      setError("Пожалуйста, введите корректный номер телефона");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name || "Не указано", phone, serviceType, source: "Hero form" }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Ошибка отправки. Попробуйте еще раз.");
      }
    } catch (err) {
      setError("Ошибка сети. Попробуйте еще раз.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-slate-950 flex items-center">
      {/* Background radial glow & Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Text / Value Prop */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-400 text-xs font-semibold mb-6 shadow-inner shadow-blue-500/10">
              <Sparkles size={14} className="text-blue-400 animate-pulse" />
              <span>Гибридная студия: Ремонт под ключ + Фотореалистичный 3D-дизайн</span>
            </div>

            {/* H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
              АМПЕР — <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-white bg-clip-text text-transparent">
                увидьте ремонт до его начала
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mb-8 font-normal leading-relaxed">
              {brandConfig.subtagline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={() => onOpenModal("Ремонт под ключ")}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-xl shadow-blue-600/30 transition-all transform active:scale-95"
              >
                <Calculator size={20} />
                <span>Получить расчёт ремонта</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#3d-section"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white font-semibold text-base border border-slate-800 transition-colors"
              >
                <span>Посмотреть 3D-пример</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 w-full">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-950 border border-blue-800/50 flex items-center justify-center text-blue-400 flex-shrink-0 mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">3D до старта</h4>
                  <p className="text-xs text-slate-400">Полный проект</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-950 border border-blue-800/50 flex items-center justify-center text-blue-400 flex-shrink-0 mt-0.5">
                  <Shield size={16} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">Без скрытых цен</h4>
                  <p className="text-xs text-slate-400">Фиксация в договоре</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-950 border border-blue-800/50 flex items-center justify-center text-blue-400 flex-shrink-0 mt-0.5">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">Гарантия 2 года</h4>
                  <p className="text-xs text-slate-400">На все работы</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Card / Quick Form */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <div className="relative rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
              <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                Быстрый расчёт
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                Узнайте точную стоимость за 5 минут
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Заполните форму, и мы рассчитаем смету под ваш объект с учетом 3D-проекта в подарок
              </p>

              {submitted ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center text-3xl mb-4 border border-emerald-500/30">
                    ✓
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">Заявка успешно принята!</h4>
                  <p className="text-sm text-slate-300 max-w-xs">
                    Наш специалист свяжется с вами в течение 10 минут для уточнения деталей и подготовки расчёта.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-xs text-blue-400 hover:text-blue-300 underline"
                  >
                    Отправить еще одну заявку
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Ваше имя
                    </label>
                    <input
                      type="text"
                      placeholder="Алексей"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Телефон <span className="text-blue-500">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+7 (999) 000-00-00"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Интересующая услуга
                    </label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="Ремонт под ключ">Ремонт под ключ (с 3D в подарок)</option>
                      <option value="Капитальный ремонт">Капитальный ремонт</option>
                      <option value="Коммерческое помещение">Коммерческое помещение</option>
                      <option value="3D-визуализация">Только 3D-визуализация</option>
                    </select>
                  </div>

                  {error && (
                    <p className="text-xs text-rose-400 font-medium">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-white text-sm shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 mt-2"
                  >
                    {loading ? (
                      <span>Отправка...</span>
                    ) : (
                      <>
                        <Calculator size={16} />
                        <span>Получить расчёт и 3D-проект</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-slate-500 text-center mt-3">
                    Нажимая кнопку, вы соглашаетесь с{" "}
                    <span className="underline cursor-pointer hover:text-slate-400">
                      политикой конфиденциальности
                    </span>
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
