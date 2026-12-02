import React from "react";
import { brandConfig } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black">
                ⚡
              </div>
              <span className="text-white font-black text-xl">АМПЕР</span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm mb-6">
              Ремонт квартир, домов и коммерческих помещений под ключ с фотореалистичной 3D-визуализацией. Мы создаем понятные интерьеры до начала работ.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-4">Контакты</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>{brandConfig.phone}</li>
              <li>{brandConfig.email}</li>
              <li className="text-xs">{brandConfig.address}</li>
              <li className="text-xs text-slate-500">{brandConfig.workHours}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-4">Информация</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="hover:text-blue-400 cursor-pointer transition-colors">Политика конфиденциальности</li>
              <li className="hover:text-blue-400 cursor-pointer transition-colors">Договор оферты</li>
              <li className="hover:text-blue-400 cursor-pointer transition-colors">Карта сайта</li>
            </ul>
          </div>

        </div>
        <div className="border-t border-slate-900 mt-12 pt-8 text-center text-slate-600 text-xs">
          © 2026 АМПЕР. Все права защищены. Разработано с фокусом на результат.
        </div>
      </div>
    </footer>
  );
}
