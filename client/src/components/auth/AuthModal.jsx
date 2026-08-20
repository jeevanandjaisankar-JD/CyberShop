import React, { useState } from 'react';
import { X, Lock, Mail, User, Shield, Zap, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AuthModal = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    login,
    register,
  } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (authModalMode === 'login') {
      await login(email, password);
    } else {
      await register(name, email, password);
    }
    setLoading(false);
  };

  const handleQuickDemoLogin = async (demoRole) => {
    setLoading(true);
    if (demoRole === 'admin') {
      setEmail('admin@cybershop.io');
      setPassword('password123');
      await login('admin@cybershop.io', 'password123');
    } else {
      setEmail('customer@cybershop.io');
      setPassword('password123');
      await login('customer@cybershop.io', 'password123');
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md bg-cyber-900 border border-cyber-700 rounded-3xl shadow-2xl overflow-hidden z-10 p-6 md:p-8 text-slate-200 cyber-grid"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-xl bg-cyber-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-cyber-cyan/20 border border-cyber-cyan flex items-center justify-center mx-auto mb-3 shadow-glow-cyan">
            <Zap className="w-6 h-6 text-cyber-cyan" />
          </div>
          <h3 className="font-orbitron font-extrabold text-xl text-white">
            {authModalMode === 'login' ? 'CYBER AUTHENTICATION' : 'INITIALIZE OPERATOR'}
          </h3>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Access encrypted checkout, orders & custom gear
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-cyber-950 border border-cyber-800 mb-6">
          <button
            onClick={() => setAuthModalMode('login')}
            className={`py-2 text-xs font-orbitron font-bold uppercase rounded-xl transition-all ${
              authModalMode === 'login'
                ? 'bg-cyber-cyan text-cyber-950 shadow-glow-cyan'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setAuthModalMode('register')}
            className={`py-2 text-xs font-orbitron font-bold uppercase rounded-xl transition-all ${
              authModalMode === 'register'
                ? 'bg-cyber-cyan text-cyber-950 shadow-glow-cyan'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Register
          </button>
        </div>

        {/* 1-Click Quick Demo Login Shortcuts */}
        {authModalMode === 'login' && (
          <div className="mb-6 p-3 rounded-2xl bg-cyber-950/80 border border-cyber-800/80 space-y-2">
            <div className="flex items-center space-x-1.5 text-[10px] font-mono text-slate-400 uppercase">
              <Sparkles className="w-3 h-3 text-cyber-cyan" />
              <span>Instant Recruiter / Demo Access</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('admin')}
                className="px-2.5 py-2 rounded-xl bg-cyber-purple/20 border border-cyber-purple/50 text-cyber-purple text-[11px] font-mono font-bold hover:bg-cyber-purple/30 hover:shadow-glow-purple transition-all text-left truncate"
              >
                ⚡ Admin Node
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('customer')}
                className="px-2.5 py-2 rounded-xl bg-cyber-cyan/15 border border-cyber-cyan/40 text-cyber-cyan text-[11px] font-mono font-bold hover:bg-cyber-cyan/25 hover:shadow-glow-cyan transition-all text-left truncate"
              >
                👤 Customer Node
              </button>
            </div>
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {authModalMode === 'register' && (
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">
                Full Handle / Operator Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Neo Anderson"
                  required
                  className="w-full bg-cyber-950 border border-cyber-700 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:border-cyber-cyan focus:outline-none"
                />
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              Neural Network Email
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="agent@matrix.net"
                required
                className="w-full bg-cyber-950 border border-cyber-700 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:border-cyber-cyan focus:outline-none"
              />
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              Cipher Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-cyber-950 border border-cyber-700 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:border-cyber-cyan focus:outline-none"
              />
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-blue-500 text-cyber-950 font-orbitron font-bold text-xs uppercase tracking-wider hover:shadow-glow-cyan disabled:opacity-50 transition-all mt-2"
          >
            {loading
              ? 'Verifying Cryptographic Node...'
              : authModalMode === 'login'
              ? 'Authenticate & Connect'
              : 'Register New Operator'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
