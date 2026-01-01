import { useState, useEffect } from 'react';
import FireworksCanvas from './components/FireworksCanvas';
import YearTransition from './components/YearTransition';
import CelebrationMessage from './components/CelebrationMessage';

const App = () => {
  const [phase, setPhase] = useState('initial'); // initial, transitioning, celebrating

  useEffect(() => {
    const sequenceTimeout = setTimeout(() => {
      setPhase('transitioning');

      setTimeout(() => {
        setPhase('celebrating');
      }, 1200);
    }, 2000);

    return () => clearTimeout(sequenceTimeout);
  }, []);

  return (
    <div className="relative w-full h-screen bg-slate-950 overflow-hidden flex flex-col items-center justify-center font-sans selection:bg-yellow-500/30">
      <FireworksCanvas isActive={phase === 'celebrating'} />

      <div className="z-10 text-center select-none flex flex-col items-center">
        {/* Header */}
        <div className="mb-6 overflow-hidden">
          <h1 className={`text-3xl md:text-5xl font-light tracking-[0.3em] uppercase transition-all duration-1000 
            ${phase === 'initial' ? 'opacity-0 translate-y-8 animate-fade-in text-slate-400' : 'opacity-100 translate-y-0 text-slate-300'}
          `}>
            Happy New Year
          </h1>
        </div>

        <YearTransition phase={phase} />

        <CelebrationMessage isVisible={phase === 'celebrating'} />
      </div>

      <style>{`
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1.5s ease-out forwards;
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(180deg); }
        }
      `}</style>
    </div>
  );
};

export default App;
