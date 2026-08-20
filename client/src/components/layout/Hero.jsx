import React from 'react';
import { Sparkles, Shield, Cpu, Zap, ArrowRight } from 'lucide-react';

const Hero = ({ onExploreClick }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-12 md:pb-24 border-b border-cyber-800/80 cyber-grid">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-cyan/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyber-pink/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono tracking-wider uppercase shadow-glow-cyan">
              <Sparkles className="w-3.5 h-3.5" />
              <span>2026 Cyber Hardware Drop // Gen-4 Neural</span>
            </div>

            {/* Headline */}
            <h1 className="font-orbitron text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
              GEAR UP FOR THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink">
                NEXT FRONTIER
              </span>
            </h1>

            {/* Description */}
            <p className="text-slate-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
              Equip yourself with custom cyberdecks, micro-OLED heads-up displays, EEG neural interfaces, and air-gapped cryptographic defense systems.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-cyber-cyan text-cyber-950 font-orbitron font-bold text-sm tracking-wider uppercase hover:shadow-glow-cyan hover:brightness-110 active:scale-95 transition-all"
              >
                <span>Enter Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-2 px-4 py-3 rounded-xl bg-cyber-900/80 border border-cyber-700/80 text-slate-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-cyber-neon animate-ping" />
                <span>ALL NODES ONLINE</span>
              </div>
            </div>

            {/* Telemetry Feature Badges */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-cyber-800/80">
              <div className="flex items-center space-x-2 text-slate-300">
                <Shield className="w-4 h-4 text-cyber-cyan" />
                <span className="text-xs font-mono">EAL6+ Vault Security</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <Cpu className="w-4 h-4 text-cyber-purple" />
                <span className="text-xs font-mono">Quantum Actuation</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <Zap className="w-4 h-4 text-cyber-pink" />
                <span className="text-xs font-mono">Instant Drone Drop</span>
              </div>
            </div>
          </div>

          {/* Right Column Featured Floating Rig */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl p-1 bg-gradient-to-b from-cyber-cyan/40 via-cyber-purple/20 to-transparent shadow-2xl animate-float">
              <div className="relative rounded-[22px] bg-cyber-900/90 p-6 border border-cyber-700/80 backdrop-blur-xl overflow-hidden">
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-2.5 py-1 bg-cyber-pink text-white font-mono text-[10px] font-bold uppercase rounded-lg shadow-glow-pink tracking-wider">
                    HOT DROP
                  </span>
                </div>

                <div className="relative aspect-video rounded-xl overflow-hidden bg-cyber-950 mb-4 group">
                  <img
                    src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=700&q=80"
                    alt="Cyberdeck Mk-IV"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyber-950 via-transparent to-transparent opacity-80" />
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-mono uppercase tracking-widest text-cyber-cyan">
                    CyberGrid Systems
                  </p>
                  <h3 className="font-orbitron font-bold text-lg text-white">
                    Cyberdeck Portable Terminal Mk-IV
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    7.9" Ultrawide touchscreen, Sub-1GHz SDR transceiver, and Cherry MX switches.
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-cyber-800">
                    <div>
                      <span className="text-xs text-slate-500 line-through mr-2 font-mono">
                        $899.99
                      </span>
                      <span className="font-orbitron font-bold text-lg text-cyber-cyan">
                        $799.99
                      </span>
                    </div>
                    <span className="text-xs font-mono text-cyber-neon bg-cyber-neon/10 px-2 py-1 rounded border border-cyber-neon/30">
                      8 IN STOCK
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
