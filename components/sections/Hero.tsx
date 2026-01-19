import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';
import { SectionProps } from '../../types';

export const Hero: React.FC<SectionProps> = ({ onCtaClick }) => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-900 text-white clip-diagonal-bottom pb-20">
      {/* Dynamic Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/122/1920/1080" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent" />
        
        {/* Geometric Overlays */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-600/20 transform skew-x-12 translate-x-20 mix-blend-overlay" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-slate-800/50 transform -skew-x-12 -translate-x-10" />
      </div>

      <div className="container mx-auto px-4 z-10 relative mt-10 md:mt-0">
        <div className="max-w-4xl">
          <div className="inline-block px-4 py-1 border border-brand-500/50 text-brand-400 text-sm font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
            Производство в Ставрополе
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-8">
            Идеальная геометрия <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-white">
              Алюминиевых Фасадов
            </span>
          </h1>
          
          <p className="text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light">
            Производство кассет и коробов из композитных панелей на станках ЧПУ. 
            Мы превращаем архитектурные проекты в безупречную реальность для застройщиков и бизнеса.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={onCtaClick} className="group">
              Рассчитать проект
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth'})}>
              Наши работы
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-400">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};