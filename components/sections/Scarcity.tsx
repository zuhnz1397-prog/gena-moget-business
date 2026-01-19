import React from 'react';
import { Timer } from 'lucide-react';

export const Scarcity: React.FC = () => {
  return (
    <section className="bg-brand-600 text-white py-4">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
        <Timer className="animate-pulse" />
        <p className="font-semibold text-lg">
          Внимание: Производственный план на этот месяц заполнен на 85%. Осталось слотов для переработки: <span className="font-bold underline decoration-white decoration-2">350 м²</span>
        </p>
      </div>
    </section>
  );
};