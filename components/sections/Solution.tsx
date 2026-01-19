import React from 'react';
import { SectionProps } from '../../types';
import { Cpu, Maximize, Zap, Layers } from 'lucide-react';

export const Solution: React.FC<SectionProps> = () => {
  return (
    <section className="py-24 bg-slate-900 text-white clip-diagonal-top relative overflow-hidden">
      {/* Background Tech pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className="container mx-auto px-4 relative z-10 pt-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <div className="relative">
              <img 
                src="https://picsum.photos/id/20/800/600" 
                alt="CNC Machine Process" 
                className="shadow-2xl border-4 border-slate-800 relative z-10" 
              />
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-brand-500 z-0"></div>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <div className="inline-block px-3 py-1 bg-brand-600 text-xs font-bold uppercase tracking-widest mb-4">
              Решение
            </div>
            <h2 className="text-4xl font-bold mb-6">
              Промышленная точность ЧПУ
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Мы устранили человеческий фактор. Наше производство оснащено современными фрезерными станками с числовым программным управлением. Это гарантирует микронную точность каждой кассеты.
            </p>

            <div className="space-y-6">
              {[
                { icon: <Cpu />, title: "Автоматизированный раскрой", text: "Оптимизация листа, минимизация отходов до 2%." },
                { icon: <Maximize />, title: "Идеальная геометрия 90°", text: "Каждая кассета встает в подсистему без подгонки молотком." },
                { icon: <Zap />, title: "Скорость X3", text: "Производим до 200 м² готовых изделий в смену." }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="p-3 bg-slate-800 text-brand-400 rounded-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};