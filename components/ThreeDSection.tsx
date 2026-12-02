import React, { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Center } from "@react-three/drei";
import * as THREE from "three";
import { Sparkles, Box, Check, ArrowRight, Layers, Sliders, Shield } from "lucide-react";

interface ThreeDSectionProps {
  onOpenModal: (service: string) => void;
}

// Procedural 3D Room / Apartment placeholder scene
function RoomScene({ materialType }: { materialType: string }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });

  // Material color variants based on picker
  const floorColors: Record<string, string> = {
    wood: "#8B5A2B",
    marble: "#E2E8F0",
    darkTile: "#1E293B",
  };

  const wallColors: Record<string, string> = {
    white: "#F8FAFC",
    grey: "#64748B",
    blue: "#1E3A8A",
  };

  const currentFloorColor = floorColors[materialType] || "#8B5A2B";
  const currentWallColor = wallColors[materialType] || "#F8FAFC";

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[5, 5]} />
        <meshStandardMaterial color={currentFloorColor} roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 2, -2.5]}>
        <planeGeometry args={[5, 4]} />
        <meshStandardMaterial color={currentWallColor} roughness={0.8} />
      </mesh>

      {/* Left Wall */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-2.5, 2, 0]}>
        <planeGeometry args={[5, 4]} />
        <meshStandardMaterial color={currentWallColor} roughness={0.8} />
      </mesh>

      {/* Sofa / Furniture Placeholder */}
      <group position={[0, 0.5, -1]}>
        {/* Sofa base */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3, 0.8, 1.2]} />
          <meshStandardMaterial color="#334155" roughness={0.5} />
        </mesh>
        {/* Sofa back */}
        <mesh position={[0, 0.8, -0.5]}>
          <boxGeometry args={[3, 1, 0.3]} />
          <meshStandardMaterial color="#334155" roughness={0.5} />
        </mesh>
        {/* Cushions */}
        <mesh position={[-0.8, 0.5, 0.1]}>
          <boxGeometry args={[1.2, 0.4, 1]} />
          <meshStandardMaterial color="#3b82f6" roughness={0.4} />
        </mesh>
        <mesh position={[0.8, 0.5, 0.1]}>
          <boxGeometry args={[1.2, 0.4, 1]} />
          <meshStandardMaterial color="#3b82f6" roughness={0.4} />
        </mesh>
      </group>

      {/* Coffee Table */}
      <group position={[0, 0.25, 0.6]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.4, 0.4, 0.8]} />
          <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>

      {/* Ambient & Directional Lights */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
      <pointLight position={[0, 3, 0]} intensity={1} color="#38bdf8" />
    </group>
  );
}

export default function ThreeDSection({ onOpenModal }: ThreeDSectionProps) {
  const [materialType, setMaterialType] = useState("wood");
  const [sliderPos, setSliderPos] = useState(50);
  const [webglSupported, setWebglSupported] = useState(true);

  React.useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch (e) {
      setWebglSupported(false);
    }
  }, []);

  const features3d = [
    {
      title: "Фотореалистичные рендеры 4K",
      desc: "Точная передача фактуры дерева, камня, текстиля и отражений в стекле.",
    },
    {
      title: "3D-модели интерьера и мебели",
      desc: "Индивидуальная проработка встроенной мебели и эргономики пространства.",
    },
    {
      title: "Анимационные walkthrough-туры",
      desc: "Виртуальная прогулка по вашей квартире до закупки материалов.",
    },
    {
      title: "Интерактивный просмотр в браузере",
      desc: "Вращайте комнату, меняйте материалы и цвета стен в реальном времени.",
    },
    {
      title: "Подбор освещения и света",
      desc: "Моделирование дневного и вечернего сценария освещения.",
    },
    {
      title: "UI/UX-инженерия проекта",
      desc: "Удобный интерфейс согласования чертежей и правок онлайн.",
    },
  ];

  return (
    <section id="3d-section" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-400 text-xs font-semibold mb-4">
            <Sparkles size={14} className="text-blue-400 animate-pulse" />
            <span>Инновация АМПЕР</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Ваш ремонт — сначала в 3D, затем в реальности
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            АМПЕР создаёт фотореалистичные 3D-визуализации, детальные модели и анимационные презентации интерьера. Управляйте материалами прямо на экране.
          </p>
        </div>

        {/* Interactive 3D Demo Sandbox Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">

          {/* Left: 3D Canvas Sandbox */}
          <div className="lg:col-span-7 rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl relative h-[420px] sm:h-[480px] flex flex-col">
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-800 text-xs font-semibold text-white">
              <Box size={14} className="text-blue-400" />
              <span>Интерактивная 3D-комната в реальном времени</span>
            </div>

            {webglSupported ? (
              <div className="w-full h-full cursor-grab active:cursor-grabbing">
                <Canvas camera={{ position: [4, 3, 4], fov: 50 }}>
                  <Suspense fallback={null}>
                    <RoomScene materialType={materialType} />
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
                  </Suspense>
                </Canvas>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-950 text-slate-400 p-6 text-center">
                <p>WebGL не поддерживается вашим браузером. Пожалуйста, обновите систему для просмотра интерактивной 3D-сцены.</p>
              </div>
            )}

            {/* Material Switcher bar inside canvas */}
            <div className="absolute bottom-4 left-4 right-4 z-20 bg-slate-950/80 backdrop-blur-md p-3 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-300">Выберите материал пола/стен:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMaterialType("wood")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    materialType === "wood" ? "bg-blue-600 text-white" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  Дубовый паркет
                </button>
                <button
                  onClick={() => setMaterialType("marble")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    materialType === "marble" ? "bg-blue-600 text-white" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  Светлый мрамор
                </button>
                <button
                  onClick={() => setMaterialType("darkTile")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    materialType === "darkTile" ? "bg-blue-600 text-white" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  Графитовый лофт
                </button>
              </div>
            </div>
          </div>

          {/* Right: Capabilities list & secondary CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <h3 className="text-2xl font-bold text-white mb-4">
              Технологии и экспертиза 3D-разработки
            </h3>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Владелец компании — профессиональный 3D-разработчик с опытом в UI/UX. Мы гарантируем безупречное соответствие виртуального проекта и готового ремонта.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features3d.slice(0, 4).map((feat, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  <h4 className="text-white font-semibold text-xs mb-1">{feat.title}</h4>
                  <p className="text-[11px] text-slate-400">{feat.desc}</p>
                </div>
              ))}
            </div>

            {/* Secondary CTA for 3D */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-950/60 to-slate-900 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-white font-bold text-sm mb-1">Нужна отдельная 3D-визуализация?</h4>
                <p className="text-xs text-slate-400">Для дизайнеров, девелоперов и собственников</p>
              </div>
              <button
                onClick={() => onOpenModal("3D-визуализация")}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-semibold text-xs border border-slate-700 transition-all flex items-center justify-center gap-2 flex-shrink-0"
              >
                <Sparkles size={14} />
                <span>Заказать 3D</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
