import React from 'react';
import { AlertTriangle, XCircle, Clock, Ruler } from 'lucide-react';

export const Problem: React.FC = () => {
  const problems = [
    {
      icon: <Ruler size={32} />,
      title: "Кривая геометрия",
      desc: "Ручная резка и фрезеровка приводят к зазорам на фасаде, портящим вид здания."
    },
    {
      icon: <Clock size={32} />,
      title: "Срыв сроков",
      desc: "Медленное ручное производство тормозит монтажные бригады и сдачу объекта."
    },
    {
      icon: <AlertTriangle size={32} />,
      title: "Перерасход материала",
      desc: "Ошибки раскроя увеличивают бюджет на закупку алюминия на 15-20%."
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Почему 80% фасадов выглядят <span className="text-red-600 decoration-4 underline decoration-red-200">дешево</span>?
          </h2>
          <p className="text-lg text-slate-600">
            Строительные компании и владельцы недвижимости постоянно сталкиваются с одной и той же проблемой при заказе фасадов у "гаражных" мастеров.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((item, idx) => (
            <div key={idx} className="group relative p-8 bg-slate-50 border border-slate-100 hover:border-red-200 hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity text-red-500">
                <XCircle size={48} />
              </div>
              <div className="text-red-500 mb-6 group-hover:scale-110 transition-transform duration-300 origin-left">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};