const YearTransition = ({ phase }) => {
  const goldTextClass = "text-transparent bg-clip-text bg-gradient-to-br from-amber-100 via-yellow-400 to-amber-500 drop-shadow-[0_0_15px_rgba(251,191,36,0.5)]";
  const slateTextClass = "text-slate-600";

  return (
    <div className="relative text-[8rem] md:text-[12rem] leading-none font-bold tracking-tighter flex items-baseline justify-center perspective-1000">
      {/* Static Part: "202" */}
      <div className="relative">
        <span className={`transition-opacity duration-1000 ${phase === 'initial' ? 'opacity-100' : 'opacity-0'} ${slateTextClass}`}>
          202
        </span>
        <span className={`absolute top-0 left-0 transition-opacity duration-1000 ${phase === 'initial' ? 'opacity-0' : 'opacity-100'} ${goldTextClass}`}>
          202
        </span>
      </div>

      {/* Moving Part: "5" -> "6" */}
      <div className="relative h-[1em] w-[0.6em] overflow-hidden ml-1 md:ml-2">
        <div className={`flex flex-col transition-transform duration-[1200ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]
          ${phase === 'initial' ? 'translate-y-0' : '-translate-y-1/2'}
        `}>
          <div className={`h-[1em] flex items-center justify-center ${slateTextClass}`}>
            5
          </div>
          <div className={`h-[1em] flex items-center justify-center ${goldTextClass}`}>
            6
          </div>
        </div>
      </div>
    </div>
  );
};

export default YearTransition;

