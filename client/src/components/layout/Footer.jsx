import React, { useState } from 'react';
import { Zap, Github, Twitter, Disc as Discord, Shield, Terminal, Send } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const Footer = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    showToast('Subscribed to CyberShop Quantum Feed // 2026', 'success');
    setEmail('');
  };

  return (
    <footer className="w-full bg-cyber-950 border-t border-cyber-800 text-slate-400 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-cyber-cyan/20 border border-cyber-cyan flex items-center justify-center">
                <Zap className="w-4 h-4 text-cyber-cyan" />
              </div>
              <span className="font-orbitron font-bold text-xl tracking-wider text-white">
                CYBER<span className="text-cyber-cyan">SHOP</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Equipping cyberpunks, engineers, and digital nomads with military-grade hardware, neural peripherals, and encrypted air-gapped security.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://github.com/jeevanandjaisankar-JD/CyberShop"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-cyber-900 border border-cyber-800 text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <div className="p-2.5 rounded-lg bg-cyber-900 border border-cyber-800 text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-all cursor-pointer">
                <Twitter className="w-4 h-4" />
              </div>
              <div className="p-2.5 rounded-lg bg-cyber-900 border border-cyber-800 text-slate-300 hover:text-cyber-purple hover:border-cyber-purple/40 transition-all cursor-pointer">
                <Discord className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="font-orbitron font-bold text-xs uppercase tracking-widest text-slate-200 mb-4">
              Gear Departments
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="hover:text-cyber-cyan transition-colors cursor-pointer">Cyberpunk Tech</li>
              <li className="hover:text-cyber-cyan transition-colors cursor-pointer">Wearables & HUDs</li>
              <li className="hover:text-cyber-cyan transition-colors cursor-pointer">Components & Liquid Rigs</li>
              <li className="hover:text-cyber-cyan transition-colors cursor-pointer">IoT & Cryptosec</li>
              <li className="hover:text-cyber-cyan transition-colors cursor-pointer">Quantum Accessories</li>
            </ul>
          </div>

          {/* System Telemetry */}
          <div>
            <h4 className="font-orbitron font-bold text-xs uppercase tracking-widest text-slate-200 mb-4">
              Grid Telemetry
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li className="flex items-center space-x-2 text-cyber-neon">
                <span className="w-2 h-2 rounded-full bg-cyber-neon animate-pulse" />
                <span>STATUS: 100% OPERATIONAL</span>
              </li>
              <li className="text-slate-400">LATENCY: &lt; 12ms</li>
              <li className="text-slate-400">CIPHER: AES-256-GCM</li>
              <li className="text-slate-400">NODE: ASIA-SOUTH1</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-orbitron font-bold text-xs uppercase tracking-widest text-slate-200 mb-4">
              Quantum Signals
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Receive stealth drop alerts & zero-day gear releases.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="agent@net.matrix"
                  className="w-full bg-cyber-900 border border-cyber-700/80 rounded-xl py-2 pl-3 pr-10 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyber-cyan"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 p-1 rounded-lg bg-cyber-cyan text-cyber-950 hover:brightness-110"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cyber-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono">
          <p>© 2026 CYBERSHOP NETWORKS // ALL PROTOCOLS RESERVED</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <span>TERMS OF ENGAGEMENT</span>
            <span>PRIVACY CIPHER</span>
            <span>SECURITY AUDIT</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
