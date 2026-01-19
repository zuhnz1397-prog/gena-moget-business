import React from 'react';
import { FileCheck } from 'lucide-react';

export const Guarantee: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-slate-100">
      <div className="container mx-auto px-4">
        <div className="border-2 border-slate-900 p-8 md:p-12 max-w-4xl mx-auto relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-6">
            <FileCheck size={48} className="text-brand-600" />
          </div>
          
          <h2 className="text-3xl font-bold text-center mb-6 mt-4">Железная гарантия</h2>
          <p className="text-center text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Мы гарантируем соответствие размеров чертежам КМД с точностью до 0.5 мм. 
            Если кассета не встанет в проектное положение по нашей вине — 
            <span className="font-bold text-slate-900"> мы переделаем её за свой счет в течение 24 часов</span> и бесплатно доставим на объект.
          </p>
        </div>
      </div>
    </section>
  );
};