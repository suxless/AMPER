import React, { useState } from "react";
import { X, Calculator, CheckCircle2, Phone, Send } from "lucide-react";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function LeadModal({ isOpen, onClose, defaultService = "Ремонт под ключ" }: LeadModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState(defaultService);
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(true);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 6) {
      setError("Пожалуйста, введите корректный номер телефона");
      return;
    }
    if (!consent) {
      setError("Необходимо согласие на обработку персональных данных");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name || "Не указано", phone, serviceType, comment, source: "Modal popup" }),
      });
      if (res.ok) {
        setSuccess(true);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white p-2 rounded-xl bg-slate-950 border border-slate-800 transition-colors"
          aria-label="Закрыть"
        >
          <X size={20} />
        </button>

        {success ? (
          <div className="py-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center text-3xl mb-4 border border-emerald-500/30">
              ✓
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Заявка успешно отправлена!</h3>
            <p className="text-sm text-slate-300 max-w-sm mb-8">
              Спасибо за доверие к АМПЕР. Наш специалист свяжется с вами в течение 10 минут для уточнения деталей.
            </p>
            <button
              onClick={() => {
                setSuccess(false);
                onClose();
              }}
              className="px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm shadow-lg shadow-blue-600/30"
            >
              Закрыть окно
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-950 text-blue-400 border border-blue-800/60 uppercase tracking-wider">
                Заявка на расчет
              </span>
              <h3 className="text-2xl font-black text-white mt-2">
                Получите расчёт и 3D-проект в подарок
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Заполните форму, и мы подготовим смету под ваши параметры
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Ваше имя
                </label>
                <input
                  type="text"
                  placeholder="Александр"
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
                  Тип услуги
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                >
                  <option value="Ремонт под ключ">Ремонт под ключ</option>
                  <option value="Капитальный ремонт">Капитальный ремонт</option>
                  <option value="Коммерческое помещение">Коммерческое помещение</option>
                  <option value="Ремонт санузла">Ремонт санузла</option>
                  <option value="Ремонт кухни">Ремонт кухни</option>
                  <option value="3D-визуализация">Только 3D-визуализация</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Комментарий (необязательно)
                </label>
                <textarea
                  rows={2}
                  placeholder="Площадь квартиры, ЖК или пожелания..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="modalConsent"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-blue-600 focus:ring-0"
                />
                <label htmlFor="modalConsent" className="text-[11px] text-slate-400">
                  Согласие на обработку персональных данных
                </label>
              </div>

              {error && (
                <p className="text-xs text-rose-400 font-medium">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-white text-sm shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 mt-4"
              >
                {loading ? (
                  <span>Отправка...</span>
                ) : (
                  <>
                    <Calculator size={16} />
                    <span>Получить расчёт ремонта</span>
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
