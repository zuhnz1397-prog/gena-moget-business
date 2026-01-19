import React from 'react';
import { SectionProps } from '../../types';

export const Achievements: React.FC<SectionProps> = ({ id }) => {
  return (
    <section id={id} className="py-20 bg-brand-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Квадратных метров", val: "50,000+" },
            { label: "Реализованных проектов", val: "120+" },
            { label: "Лет на рынке", val: "7" },
            { label: "Довольных заказчиков", val: "100%" },
          ].map((stat, idx) => (
            <div key={idx} className="text-center relative">
               {idx !== 3 && <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-slate-300"></div>}
               <div className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-2 font-mono tracking-tighter">
                 {stat.val}
               </div>
               <div className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                 {stat.label}
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};