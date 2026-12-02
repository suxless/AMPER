import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "АМПЕР — Ремонт под ключ и фотореалистичная 3D-визуализация интерьеров",
  description: "АМПЕР — гибридная компания по ремонту под ключ и 3D-визуализации. Увидьте ваш будущий интерьер в 3D до начала работ. Прозрачная смета, фиксированные сроки, гарантия 2 года.",
  openGraph: {
    title: "АМПЕР — увидьте ремонт до его начала",
    description: "Профессиональный ремонт и 3D-визуализация интерьеров под ключ.",
    type: "website",
    url: "https://amper-remont.ru",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className="bg-slate-950 text-slate-100 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
