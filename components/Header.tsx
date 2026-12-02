import React, { useState, useEffect } from "react";
import Link from "next/link";
import { brandConfig } from "@/data/content";
import { Menu, X, Phone, Calculator, ArrowRight } from "lucide-react";

interface HeaderProps {
  onOpenModal: (service?: string) => void;
}

export default function Header({ onOpenModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Услуги", href: "#services" },
    { name: "3D-визуализация", href: "#3d-section" },
    { name: "Проекты", href: "#portfolio" },
    { name: "Как работаем", href: "#process" },
    { name: "Отзывы", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Контакты", href: "#contacts" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              ⚡
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-xl tracking-wider">
                АМПЕР
              </span>
              <span className="text-[10px] text-blue-400 font-medium tracking-widest uppercase">
                Ремонт & 3D
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Area */}
          <div className="hidden sm:flex items-center gap-6">
            <a
              href={`tel:${brandConfig.phoneClean}`}
              className="flex items-center gap-2 text-slate-200 hover:text-blue-400 font-semibold text-sm transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400">
                <Phone size={14} />
              </div>
              <span className="hidden xl:inline">{brandConfig.phone}</span>
            </a>

            <button
              onClick={() => onOpenModal("Ремонт под ключ")}
              className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 p-px font-semibold text-white shadow-lg shadow-blue-600/25 active:scale-95 transition-all"
            >
              <span className="flex items-center gap-2 px-5 py-2.5 rounded-[11px] bg-slate-950/20 group-hover:bg-transparent transition-colors text-sm">
                <Calculator size={16} />
                <span>Получить расчёт</span>
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => onOpenModal("Ремонт под ключ")}
              className="sm:hidden px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium text-xs shadow-md shadow-blue-600/30"
            >
              Расчёт
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-300 hover:text-white p-2 rounded-lg bg-slate-950/40 border border-slate-800"
              aria-label="Меню"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800/80 px-6 py-6 shadow-2xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-4 mb-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-blue-400 py-1 transition-colors border-b border-slate-900"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-4 pt-2 border-t border-slate-800">
            <a
              href={`tel:${brandConfig.phoneClean}`}
              className="flex items-center justify-center gap-2 text-slate-100 font-bold text-base py-3 rounded-xl bg-slate-900 border border-slate-800"
            >
              <Phone size={18} className="text-blue-400" />
              <span>{brandConfig.phone}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal("Ремонт под ключ");
              }}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-600/30"
            >
              <Calculator size={18} />
              <span>Получить расчёт ремонта</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
