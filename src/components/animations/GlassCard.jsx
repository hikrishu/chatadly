import React from "react";

const GlassCard = ({ step, title, subtext, className='', action }) => {
  return (
    <div
      className={`
        relative flex flex-col justify-center items-start p-6 rounded-2xl
        bg-white/10 backdrop-blur-lg border border-white/20
        shadow-glow hover:shadow-glow-lg transition-all duration-300 space-y-6
        ${className}
      `}
    >
    {action}

      {/* Step number */}
      <div className="text-primary font-bold text-2xl md:text-3xl mb-12">
        Step {step}
      </div>

      {/* Step title */}
      <h3 className="text-white/80 font-bold text-xl md:text-3xl lg:text-4xl tracking-tight mb-1">
        {title}
      </h3>

      {/* Step subtext */}
      <p className="text-amber-300/90 text-base md:lg">{subtext}</p>
    </div>
  );
};

export default GlassCard;
