/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Bolt, 
  ArrowRight, 
  Play, 
  Users, 
  LineChart, 
  Layers, 
  Globe, 
  Check, 
  Sparkles,
  Award
} from 'lucide-react';

interface LandingPageProps {
  onGoToDashboard: () => void;
  onAuthScreenClick: () => void;
  user: any;
}

export default function LandingPage({ onGoToDashboard, onAuthScreenClick, user }: LandingPageProps) {
  const [activeSection, setActiveSection] = React.useState<'home' | 'features'>('home');

  React.useEffect(() => {
    const handleScroll = () => {
      const homeEl = document.getElementById('home');
      const featuresEl = document.getElementById('features');
      if (!homeEl || !featuresEl) return;

      const scrollPos = window.scrollY + 100;
      if (scrollPos >= featuresEl.offsetTop) {
        setActiveSection('features');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-650 dark:text-zinc-100 font-sans overflow-x-hidden min-h-screen flex flex-col">
      
      {/* Top Header navbar */}
      <header className="w-full h-20 flex items-center bg-zinc-50/95 dark:bg-zinc-950/95 border-b border-zinc-200 dark:border-zinc-800/80 flex justify-between px-8 md:px-16 fixed top-0 z-50 backdrop-blur-md">
        <div className="flex items-center gap-8">
          <span className="text-3xl font-extrabold tracking-tight text-indigo-650 dark:text-indigo-400 flex items-center gap-3">
            <Bolt className="h-7 w-7 text-indigo-600 fill-indigo-600 dark:text-indigo-400 dark:fill-indigo-400 animate-pulse" />
            TaskVelocity
          </span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-bold font-sans uppercase tracking-widest absolute left-1/2 -translate-x-1/2">
          <a 
            onClick={() => setActiveSection('home')}
            className={`pb-1.5 transition-all cursor-pointer ${
              activeSection === 'home' 
                ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400' 
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100'
            }`} 
            href="#home"
          >
            Home
          </a>
          <a 
            onClick={() => setActiveSection('features')}
            className={`pb-1.5 transition-all cursor-pointer ${
              activeSection === 'features' 
                ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400' 
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100'
            }`} 
            href="#features"
          >
            Features
          </a>
        </nav>
        <div className="flex items-center gap-5">
          <button
            onClick={user ? onGoToDashboard : onAuthScreenClick}
            className="px-5 py-2.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-650 dark:text-indigo-400 hover:bg-indigo-500/20 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer"
          >
            Launch System
          </button>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-705 dark:text-zinc-300 font-semibold">{user.name}</span>
              <img
                src={user.avatarUrl}
                referrerPolicy="no-referrer"
                alt={user.id}
                className="h-9 w-9 rounded-full border-2 border-indigo-500/30 object-cover cursor-pointer"
                onClick={onGoToDashboard}
              />
            </div>
          ) : (
            <button
              onClick={onAuthScreenClick}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold font-sans transition-all active:scale-95 duration-100 cursor-pointer"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main id="home" className="relative pt-32 pb-24 px-6 md:px-12 flex flex-col items-center justify-center text-center overflow-hidden flex-1 select-none">
        {/* Deep ambient radial glow */}
        <div className="kinetic-gradient absolute inset-0 -z-10"></div>

        <div className="max-w-4xl space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/5 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-widest"
          >
            <Bolt className="h-3.5 w-3.5 text-indigo-600 fill-indigo-600 dark:text-indigo-400 dark:fill-indigo-400 animate-pulse" />
            Velocity-Driven Workflow Engine
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-4xl md:text-7xl font-bold tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-600 dark:from-white dark:via-zinc-100 dark:to-zinc-500 py-2"
          >
            Master Your Workflow
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-sm md:text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto font-sans leading-relaxed"
          >
            TaskVelocity combines mathematical precision with intuitive design to help professional software engineering teams achieve absolute cognitive clarity and continuous momentum.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={user ? onGoToDashboard : onAuthScreenClick}
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/15 transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 group cursor-pointer"
            >
              {user ? 'Go to Dashboard' : 'Sign In to Dashboard'}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Dashboard floating Mockup preview with glowing effects */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-16 w-full max-w-4xl relative"
        >
          <div className="bg-white dark:bg-zinc-900 p-3.5 rounded-2xl shadow-[0_0_50px_rgba(79,70,229,0.08)] border border-zinc-200 dark:border-zinc-800 overflow-hidden transform hover:scale-[1.01] transition-transform duration-500">
            {/* Real screenshot preview supplied by image analysis */}
            <img 
              alt="Sophisticated Dark Mode Dashboard" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzR3ujAK6LK6rx-y3uMZkLfr3F1uMVC7alZafIJpWfQmFMtD-YpfhobisvXe-Yu6ifrOVH208gEWmxv1xa_MYPhduQpgYBXFcj3wLlcbcaP8cWVVEwGgnIEP4vX3lncYFSEiRVNbHqQc5N4HXul-SMmiB7MH36M0se5HL1uvWeczMJt-W47R3fe3wldQhEpQzlgv7lih1qF8vMlArLGB6bzpM_oxDaifD3wMFnHMJQkbQk0SCb3ZSOGXtaT31nri_NWyF07PDS14Y" 
              referrerPolicy="no-referrer"
              className="w-full h-auto rounded-xl border border-zinc-200 dark:border-zinc-800 filter saturate-[1.1]"
            />
          </div>
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-600/5 blur-[100px] rounded-full"></div>
          <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-indigo-600/5 blur-[120px] rounded-full"></div>
        </motion.div>
      </main>

      {/* Features bento container */}
      <section id="features" className="py-24 px-6 md:px-12 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-800 dark:text-zinc-150">Precision Tools for High-Performance Teams</h2>
            <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Engineered to eliminate administrative friction and amplify daily output across your entire organization.
            </p>
          </div>

          <div id="bento" className="space-y-12">
            {/* Row 1: Real-time Collaboration */}
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Box (left side) */}
              <div className="w-full md:w-2/3 bg-zinc-50 dark:bg-zinc-950 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800/85 overflow-hidden relative group h-64 flex items-center justify-center">
                <div className="w-full h-full relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                  <img 
                    alt="Team collaboration in modern office workspace" 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-100 dark:from-zinc-950 via-transparent to-transparent"></div>
                </div>
              </div>
              {/* Description (right side, in front of the box) */}
              <div className="w-full md:w-1/3 space-y-4 text-left">
                <div className="h-10 w-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">Real-time collaboration</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                  Synchronize your remote team instantly with live cursor tracking, live column changes, and integrated feedback loops that move at the speed of thought.
                </p>
              </div>
            </div>

            {/* Row 2: Powerful Analytics */}
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Description (left side, in front of the box) */}
              <div className="w-full md:flex-1 space-y-4 text-left md:pr-12">
                <div className="h-10 w-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                  <LineChart className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">Powerful Analytics</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                  Visualize project velocity trends with custom-styled dynamic dashboard charting.
                </p>
              </div>
              {/* Box (right side) */}
              <div className="w-full md:w-5/12 bg-zinc-100/40 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-800 p-8 rounded-3xl flex flex-col justify-between hover:bg-zinc-200/20 dark:hover:bg-zinc-800/30 transition-all group h-64">
                <div className="flex-1 flex items-center justify-center text-zinc-400 dark:text-zinc-650">
                  <LineChart className="h-16 w-16 text-indigo-500/20" />
                </div>
                <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800/80 w-full">
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                    <span className="font-sans">Completed vs Scope Ratio</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-mono">+12% over target</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-900 rounded-full overflow-hidden mt-2">
                    <div className="h-full bg-indigo-600 rounded-full transition-all w-4/5 group-hover:w-[92%] duration-1000"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-24 text-center relative select-none">
        <div className="kinetic-gradient absolute inset-0 -z-10 opacity-70"></div>
        <div className="max-w-2xl mx-auto px-6 space-y-6">
          <Award className="h-8 w-8 text-indigo-600 dark:text-indigo-400 mx-auto animate-bounce" />
          <h2 className="text-2xl md:text-4xl font-bold text-zinc-800 dark:text-zinc-100">Connect and Sync Today</h2>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Register your profile to authenticate under a secure corporate JWT token. Access our dashboard templates to track your deliverables quickly.
          </p>
          <button
            onClick={user ? onGoToDashboard : onAuthScreenClick}
            className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 duration-100 cursor-pointer inline-flex items-center gap-2"
          >
            {user ? 'Go to Workspace' : 'Launch Free Workspace'}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 py-12 px-6 md:px-12 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="text-left space-y-3">
            <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100">TaskVelocity</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xs leading-relaxed">
              Designed for elite speed & extreme clarity. Master your workflow.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="https://github.com/rahulbirdi" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/rahul-birdi-196b70317" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
          <div className="text-left md:text-right space-y-3 bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/80">
            <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-100">Contact Us</h4>
            <div className="flex items-center gap-2">
              <input type="email" placeholder="Enter your email..." className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs focus:outline-none focus:border-indigo-500" />
              <button className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold">Subscribe</button>
            </div>
            <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Reach out for enterprise pricing or support.</p>
          </div>
        </div>
        <div className="text-center text-xs text-zinc-400 dark:text-zinc-600 font-sans mt-12 pt-6 border-t border-zinc-200 dark:border-zinc-800/50">
          © 2026 TaskVelocity Systems Inc.
        </div>
      </footer>
    </div>
  );
}
