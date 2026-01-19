import React from 'react';

export const SocialProof: React.FC = () => {
  return (
    <section className="py-16 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-4 mb-10 text-center">
        <p className="text-slate-400 font-medium uppercase tracking-widest text-sm">Нам доверяют ведущие застройщики региона</p>
      </div>
      
      {/* Abstract representation of logos using simple typography/shapes for this demo */}
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 grayscale">
        {['ЮгСтрой', 'Эверест-Девелопмент', 'АрхБюро №1', 'Фасад-Монтаж', 'ТЦ "Галерея"'].map((name, i) => (
          <div key={i} className="text-2xl font-bold font-serif italic text-white/80 hover:text-white transition-colors cursor-default">
            {name}
          </div>
        ))}
      </div>
      
      <div className="container mx-auto px-4 mt-16 max-w-4xl">
         <div className="bg-slate-800 p-8 md:p-12 relative italic">
            <span className="text-6xl text-brand-600 absolute top-4 left-4 font-serif">"</span>
            <p className="text-xl text-slate-300 relative z-10 pl-6">
              Мы работали с разными подрядчиками, но только здесь получили идеальное совпадение кассет с проектом. Монтаж прошел на 30% быстрее обычного благодаря точной геометрии.
            </p>
            <div className="mt-6 pl-6 flex items-center gap-4">
               <div className="w-12 h-12 bg-slate-600 rounded-full overflow-hidden">
                 <img src="https://picsum.photos/id/1005/100/100" alt="Avatar" />
               </div>
               <div>
                 <div className="font-bold text-white">Алексей Смирнов</div>
                 <div className="text-sm text-brand-400">Главный инженер "СтройИнвест"</div>
               </div>
            </div>
         </div>
      </div>
    </section>
  );
};