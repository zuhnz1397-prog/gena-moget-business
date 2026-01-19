import React from 'react';
import { Check } from 'lucide-react';
import { Button } from '../ui/Button';
import { SectionProps } from '../../types';

export const Offer: React.FC<SectionProps> = ({ onCtaClick }) => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-200 relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white clip-diamond opacity-50 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/2 bg-slate-900 text-white p-10 flex flex-col justify-center relative overflow-hidden">
             {/* Decorative blob */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600 rounded-full blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
             
             <h3 className="text-sm font-bold text-brand-400 uppercase tracking-widest mb-2">Спецпредложение</h3>
             <h2 className="text-3xl font-bold mb-6">Комплексная обработка композита</h2>
             <div className="text-5xl font-bold mb-2">650 <span className="text-2xl text-slate-400 font-normal">₽/м²</span></div>
             <p className="text-slate-400 mb-8">Полный цикл производства кассеты "под ключ"</p>
             
             <Button onClick={onCtaClick} variant="primary" className="w-full">
               Получить расчет
             </Button>
          </div>
          
          <div className="md:w-1/2 p-10 flex flex-col justify-center">
            <h4 className="text-xl font-bold text-slate-900 mb-6">Что входит в стоимость:</h4>
            <ul className="space-y-4">
              {[
                "Раскрой материала на ЧПУ",
                "Фрезеровка пазов под сгиб",
                "Вырубка углов",
                "Вальцовка (при необходимости)",
                "Сборка кассеты (клепка и установка икли)",
                "Упаковка в защитную пленку"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-slate-700">
                  <div className="mr-3 text-green-500"><Check size={20} /></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};