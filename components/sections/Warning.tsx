import React from 'react';
import { AlertOctagon } from 'lucide-react';

export const Warning: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <div className="inline-flex items-center justify-center p-3 bg-red-100 rounded-full text-red-600 mb-6">
          <AlertOctagon size={32} />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">
          Не рискуйте репутацией
        </h3>
        <p className="text-slate-600">
          Фасад — это лицо здания. Дешевая ручная работа видна сразу: "пузо" на кассетах, неровные швы, отслаивание краски на сгибах. Сэкономив 50 рублей на метре сейчас, вы потеряете миллионы на стоимости здания в будущем.
        </p>
      </div>
    </section>
  );
};