import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-white text-xl font-bold mb-4">AluFacade CNC</h4>
            <p className="text-sm">
              Профессиональное производство фасадных систем в Ставрополе. Точность, скорость, качество.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Контакты</h4>
            <p>г. Ставрополь, Индустриальная зона, 4Б</p>
            <p className="mt-2">+7 (8652) 00-00-00</p>
            <p>zakaz@alufacade-stv.ru</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Напоминание</h4>
            <p className="text-sm italic border-l-2 border-brand-500 pl-4">
              Только ЧПУ фрезеровка обеспечивает долговечность и эстетику вентилируемого фасада. Не соглашайтесь на меньшее.
            </p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} AluFacade CNC. Все права защищены.</p>
          <p className="mt-2 md:mt-0">Политика конфиденциальности</p>
        </div>
      </div>
    </footer>
  );
};