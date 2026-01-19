import React from 'react';
import { ShieldCheck, Truck, PencilRuler, Banknote } from 'lucide-react';

export const Benefits: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900">Преимущества работы с заводом</h2>
          <div className="w-24 h-1 bg-brand-500 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              icon: <ShieldCheck size={40} />, 
              title: "Контроль качества", 
              desc: "Тройной контроль ОТК: вход материала, после фрезеровки, перед упаковкой." 
            },
            { 
              icon: <PencilRuler size={40} />, 
              title: "Свое КБ", 
              desc: "Штат конструкторов. Доработаем ваши чертежи или создадим КМД с нуля." 
            },
            { 
              icon: <Truck size={40} />, 
              title: "Логистика", 
              desc: "Бережная упаковка и доставка собственным транспортом по Ставрополью." 
            },
            { 
              icon: <Banknote size={40} />, 
              title: "Лучшая цена", 
              desc: "Прямые контракты с производителями алюминия. Никаких посредников." 
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 border-l-4 border-transparent hover:border-brand-500 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-brand-600 mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};