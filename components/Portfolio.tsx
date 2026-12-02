import React, { useState } from "react";
import { portfolioProjects } from "@/data/content";
import { Sparkles, Eye, ArrowRight, Layers, Sliders } from "lucide-react";

interface PortfolioProps {
  onOpenModal: (service: string) => void;
}

export default function Portfolio({ onOpenModal }: PortfolioProps) {
  const [activeTab, setActiveTab] = useState("all");
  const [sliderPosition, setSliderPosition] = useState<Record<number, number>>({
    1: 50,
    2: 50,
    4: 50,
  });

  const categories = [
    { id: "all", label: "Все проекты" },
    { id: "apartment", label: "Квартиры" },
    { id: "house", label: "Дома" },
    { id: "bathroom", label: "Санузлы" },
    { id: "kitchen", label: "Кухни" },
    { id: "office", label: "Офисы" },
  ];

  const filteredProjects = activeTab === "all"
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === activeTab);

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>, id: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.round((x / rect.width) * 100);
    setSliderPosition((prev) => ({ ...prev, [id]: percent }));
  };

  return (
    <section id="portfolio" className="py-24 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-400 text-xs font-semibold mb-4">
            <span>Реализованные объекты</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Примеры наших работ: от 3D-проекта до идеального новоселья
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Сравните 3D-визуализацию, созданную в начале, и реальное воплощение на объекте. Полное совпадение деталей.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeTab === cat.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                  : "bg-slate-950/60 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {filteredProjects.map((project) => {
            const pos = sliderPosition[project.id] ?? 50;
            return (
              <div
                key={project.id}
                className="rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col justify-between group shadow-xl"
              >
                {/* Image / Comparison slider area */}
                <div className="relative h-72 sm:h-80 w-full overflow-hidden select-none">
                  {project.has3dComparison && project.render3dImage ? (
                    <div
                      className="absolute inset-0 cursor-ew-resize"
                      onMouseMove={(e) => handleSliderMove(e, project.id)}
                      onTouchMove={(e) => handleSliderMove(e, project.id)}
                    >
                      {/* Real Photo (Base) */}
                      <img
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-slate-200 text-xs font-semibold border border-slate-800">
                        Реальность
                      </div>

                      {/* 3D Render (Overlay with clip-path) */}
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ width: `${pos}%` }}
                      >
                        <img
                          src={project.render3dImage}
                          alt={`${project.title} 3D`}
                          className="absolute inset-0 w-full h-full object-cover max-w-none"
                          style={{ width: "100%", height: "100%" }}
                        />
                        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-md bg-blue-600/90 backdrop-blur-md text-white text-xs font-semibold">
                          3D-проект
                        </div>
                      </div>

                      {/* Divider line */}
                      <div
                        className="absolute top-0 bottom-0 w-1 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] z-20 pointer-events-none"
                        style={{ left: `${pos}%` }}
                      >
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg border-2 border-white text-xs">
                          ↔
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-slate-200 text-xs font-semibold border border-slate-800">
                        Реализованный проект
                      </div>
                    </div>
                  )}

                  {/* Area / Duration tags */}
                  <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-white text-xs font-bold border border-slate-800">
                      {project.area}
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-blue-950/80 backdrop-blur-md text-blue-400 text-xs font-bold border border-blue-800/80">
                      {project.duration}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span className="font-semibold text-blue-400">{project.style}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                    <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <button
                    onClick={() => onOpenModal("Ремонт под ключ")}
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white font-semibold text-sm border border-slate-800 hover:border-transparent flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Хочу похожий проект</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
