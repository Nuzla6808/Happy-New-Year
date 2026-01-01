import { Sparkles } from 'lucide-react';

const CelebrationMessage = ({ isVisible }) => {
  return (
    <div className={`mt-12 transition-all duration-1000 transform
      ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-90'}
    `}>
      <div className="flex justify-center items-center gap-6">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-yellow-500/50"></div>
        <div className="flex items-center gap-3 text-yellow-400">
          <Sparkles className="w-6 h-6 animate-spin-slow" />
          <span className="text-lg md:text-xl tracking-[0.2em] uppercase text-yellow-100 font-light">
            Let's Celebrate
          </span>
          <Sparkles className="w-6 h-6 animate-spin-slow" />
        </div>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-yellow-500/50"></div>
      </div>
    </div>
  );
};

export default CelebrationMessage;

