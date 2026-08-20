import React from 'react';

const Badge = ({ children, variant = 'cyan', className = '' }) => {
  const variantStyles = {
    cyan: 'bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/30 shadow-[0_0_8px_rgba(0,240,255,0.2)]',
    pink: 'bg-cyber-pink/10 text-cyber-pink border-cyber-pink/30 shadow-[0_0_8px_rgba(255,0,127,0.2)]',
    purple: 'bg-cyber-purple/10 text-purple-300 border-cyber-purple/30 shadow-[0_0_8px_rgba(168,85,247,0.2)]',
    neon: 'bg-cyber-neon/10 text-cyber-neon border-cyber-neon/30 shadow-[0_0_8px_rgba(0,255,157,0.2)]',
    amber: 'bg-cyber-amber/10 text-cyber-amber border-cyber-amber/30 shadow-[0_0_8px_rgba(255,184,0,0.2)]',
    neutral: 'bg-slate-800 text-slate-300 border-slate-700',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wider uppercase border ${
        variantStyles[variant] || variantStyles.cyan
      } ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
