import React from 'react';
import { Button } from '../ui/Button';
import { SectionProps } from '../../types';

export const CTA: React.FC<SectionProps> = ({ onCtaClick }) => {
  return (
    <section className="py-24 bg-brand-600 relative overflow-hidden text-center">
      <div className="absolute inset-0 bg-slate-900/10"></div>
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10 max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Готовы к идеальному фасаду?
        </h2>
        <p className="text-xl text-brand-100 mb-10">
          Оставьте заявку сейчас, чтобы зафиксировать стоимость работ и получить бесплатный пробный образец кассеты.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button variant="secondary" size="lg" onClick={onCtaClick} className="shadow-xl">
            Обсудить проект
          </Button>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-600">
            Скачать прайс-лист
          </Button>
        </div>
      </div>
    </section>
  );
};