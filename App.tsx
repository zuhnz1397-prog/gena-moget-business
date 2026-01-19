import React, { useState } from 'react';
import { Hero } from './components/sections/Hero';
import { Problem } from './components/sections/Problem';
import { Solution } from './components/sections/Solution';
import { Achievements } from './components/sections/Achievements';
import { Benefits } from './components/sections/Benefits';
import { SocialProof } from './components/sections/SocialProof';
import { Offer } from './components/sections/Offer';
import { Scarcity } from './components/sections/Scarcity';
import { Guarantee } from './components/sections/Guarantee';
import { CTA } from './components/sections/CTA';
import { Warning } from './components/sections/Warning';
import { Footer } from './components/sections/Footer';
import { Modal } from './components/Modal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-brand-500 selection:text-white">
      <header className="fixed top-0 w-full z-40 bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100 transition-all duration-300">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-extrabold text-2xl tracking-tighter text-slate-900">
            ALU<span className="text-brand-600">FACADE</span>
          </div>
          <button 
            onClick={openModal}
            className="hidden md:block px-5 py-2 bg-slate-900 text-white text-sm font-bold hover:bg-brand-600 transition-colors"
          >
            Связаться с нами
          </button>
        </div>
      </header>

      <main className="pt-16">
        {/* 1. Attention */}
        <Hero onCtaClick={openModal} />
        
        {/* 2. Problem */}
        <Problem />
        
        {/* 3. Solution */}
        <Solution />
        
        {/* 4. Achievements */}
        <Achievements id="achievements" />
        
        {/* 5. Benefits */}
        <Benefits />
        
        {/* 6. Social Proof */}
        <SocialProof />
        
        {/* 7. Offer */}
        <Offer onCtaClick={openModal} />
        
        {/* 8. Scarcity */}
        <Scarcity />
        
        {/* 9. Guarantee */}
        <Guarantee />
        
        {/* 10. CTA */}
        <CTA onCtaClick={openModal} />
        
        {/* 11. Warning */}
        <Warning />
        
        {/* 12. Reminder/Footer */}
        <Footer />
      </main>

      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        title="Обсудить проект"
      />
    </div>
  );
};

export default App;