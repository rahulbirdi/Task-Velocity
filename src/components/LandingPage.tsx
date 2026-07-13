/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  Bolt,
  ArrowRight,
  Users,
  LineChart,
  Layers,
  Check,
  Sparkles,
  Award,
  Zap,
  Shield,
  Globe,
  ArrowUpRight,
  Star,
  Github,
  Linkedin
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

  const features = [
    {
      icon: <Users className="h-5 w-5" />,
      title: "Real-time Collaboration",
      desc: "Synchronize your remote team instantly with live cursor tracking, column changes, and integrated feedback loops.",
      color: "from-indigo-500/20 to-violet-500/20",
      borderColor: "border-indigo-500/15",
      iconBg: "bg-indigo-500/10",
      iconColor: "text-indigo-400"
    },
    {
      icon: <LineChart className="h-5 w-5" />,
      title: "Powerful Analytics",
      desc: "Visualize project velocity trends with dynamic dashboard charting and intelligent insights.",
      color: "from-cyan-500/20 to-blue-500/20",
      borderColor: "border-cyan-500/15",
      iconBg: "bg-cyan-500/10",
      iconColor: "text-cyan-400"
    },
    {
      icon: <Zap className="h-5 w-5" />,
      title: "Lightning Fast",
      desc: "Sub-50ms response times with edge-optimized delivery and intelligent local caching.",
      color: "from-amber-500/20 to-orange-500/20",
      borderColor: "border-amber-500/15",
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-400"
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: "Enterprise Security",
      desc: "End-to-end encryption with secure JWT authentication and role-based access control.",
      color: "from-emerald-500/20 to-teal-500/20",
      borderColor: "border-emerald-500/15",
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-400"
    }
  ];


  return (
    <div className="bg-[#07070e] text-zinc-100 font-sans overflow-x-hidden min-h-screen flex flex-col noise-overlay">

      {/* Ambient floating orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-5">
        <div className="absolute top-[10%] left-[15%] w-[500px] h-[500px] rounded-full bg-indigo-600/[0.04] blur-[120px] animate-float-slow" />
        <div className="absolute top-[60%] right-[10%] w-[400px] h-[400px] rounded-full bg-violet-600/[0.03] blur-[100px] animate-float-medium" />
        <div className="absolute bottom-[20%] left-[40%] w-[300px] h-[300px] rounded-full bg-cyan-600/[0.03] blur-[80px] animate-float-slow" style={{ animationDelay: '-5s' }} />
      </div>

      {/* Top Header navbar */}
      <header className="w-full h-20 flex items-center justify-between px-8 md:px-16 fixed top-0 z-50 glass-panel border-b border-white/[0.04]">
        <div className="flex items-center gap-8">
          <span className="text-xl font-extrabold tracking-tight flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Bolt className="h-4 w-4 text-white" />
            </div>
            <span className="text-gradient">TaskVelocity</span>
          </span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-semibold absolute left-1/2 -translate-x-1/2">
          <a
            onClick={() => setActiveSection('home')}
            className={`pb-1 transition-all cursor-pointer relative ${activeSection === 'home'
              ? 'text-white'
              : 'text-zinc-500 hover:text-zinc-300'
              }`}
            href="#home"
          >
            Home
            {activeSection === 'home' && (
              <motion.div layoutId="nav-indicator" className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" />
            )}
          </a>
          <a
            onClick={() => setActiveSection('features')}
            className={`pb-1 transition-all cursor-pointer relative ${activeSection === 'features'
              ? 'text-white'
              : 'text-zinc-500 hover:text-zinc-300'
              }`}
            href="#features"
          >
            Features
            {activeSection === 'features' && (
              <motion.div layoutId="nav-indicator" className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" />
            )}
          </a>
        </nav>
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-400 font-medium hidden sm:block">{user.name}</span>
              <img
                src={user.avatarUrl}
                referrerPolicy="no-referrer"
                alt={user.id}
                className="h-9 w-9 rounded-full border-2 border-indigo-500/30 object-cover cursor-pointer hover:border-indigo-400/60 transition-colors"
                onClick={onGoToDashboard}
              />
            </div>
          ) : (
            <button
              onClick={onAuthScreenClick}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl text-xs font-bold transition-all active:scale-95 duration-150 cursor-pointer shadow-lg shadow-indigo-600/20 btn-glow"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main id="home" className="relative pt-36 pb-28 px-6 md:px-12 flex flex-col items-center justify-center text-center overflow-hidden flex-1 select-none">
        <div className="hero-gradient absolute inset-0 -z-10" />

        <div className="max-w-4xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/[0.08] border border-indigo-500/20 text-indigo-300 text-[11px] font-semibold uppercase tracking-widest backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
            Velocity-Driven Workflow Engine
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-5xl md:text-8xl font-black tracking-tight leading-[0.9]"
          >
            <span className="block bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-200 to-zinc-500">Master Your</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 animate-gradient mt-2">Workflow</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base md:text-lg text-zinc-400 max-w-2xl mx-auto font-sans leading-relaxed"
          >
            TaskVelocity combines mathematical precision with intuitive design to help teams achieve absolute cognitive clarity and continuous momentum.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={user ? onGoToDashboard : onAuthScreenClick}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-2xl text-sm font-bold shadow-2xl shadow-indigo-600/25 transition-all duration-300 flex items-center justify-center gap-2.5 active:scale-95 group cursor-pointer btn-glow"
            >
              {user ? 'Go to Dashboard' : 'Get Started Free'}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
            <button
              onClick={user ? onGoToDashboard : onAuthScreenClick}
              className="w-full sm:w-auto px-8 py-4 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/[0.15] text-zinc-300 hover:text-white rounded-2xl text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer backdrop-blur-sm"
            >
              View Demo
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>


        {/* Dashboard floating Mockup preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 w-full max-w-5xl relative"
        >
          <div className="relative rounded-2xl overflow-hidden gradient-border">
            <div className="bg-[#0c0c18] p-1.5 rounded-2xl overflow-hidden">
              {/* Browser chrome bar */}
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#111120] rounded-t-xl border-b border-white/[0.04]">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 bg-white/[0.04] rounded-md text-[10px] text-zinc-500 font-mono">taskvelocity.app/dashboard</div>
                </div>
              </div>
              <img
                alt="Sophisticated Dark Mode Dashboard"
                src="assets/image.png"
                referrerPolicy="no-referrer"
                className="w-full h-auto rounded-b-xl filter saturate-[1.1] brightness-[1.05]"
              />
            </div>
          </div>
          {/* Glow behind the preview */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[80%] h-40 bg-indigo-600/[0.08] blur-[100px] rounded-full" />
          <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[60%] h-32 bg-violet-600/[0.06] blur-[80px] rounded-full" />
        </motion.div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-28 px-6 md:px-12 relative">
        <div className="mesh-gradient absolute inset-0 -z-10" />
        
        <div className="max-w-6xl mx-auto space-y-20">
          <div className="text-center space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/[0.08] border border-violet-500/20 text-violet-300 text-[11px] font-semibold uppercase tracking-widest"
            >
              <Layers className="h-3.5 w-3.5" />
              Platform Capabilities
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold tracking-tight"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400">Precision Tools for</span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-violet-400">High-Performance Teams</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm md:text-base text-zinc-500 max-w-xl mx-auto leading-relaxed"
            >
              Engineered to eliminate friction and amplify daily output across your entire organization.
            </motion.p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative bg-white/[0.02] hover:bg-white/[0.04] border ${feat.borderColor} hover:border-white/[0.1] rounded-2xl p-7 transition-all duration-500 cursor-default card-shine`}
              >
                {/* Ambient glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feat.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10 space-y-4">
                  <div className={`h-11 w-11 ${feat.iconBg} rounded-xl flex items-center justify-center ${feat.iconColor} border border-current/10 group-hover:scale-110 transition-transform duration-300`}>
                    {feat.icon}
                  </div>
                  <h3 className="text-lg font-bold text-zinc-100 group-hover:text-white transition-colors">{feat.title}</h3>
                  <p className="text-sm text-zinc-500 group-hover:text-zinc-400 leading-relaxed transition-colors">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 text-center relative select-none">
        <div className="hero-gradient absolute inset-0 -z-10 opacity-50" />
        <div className="max-w-2xl mx-auto px-6 space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="h-14 w-14 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/20 flex items-center justify-center"
          >
            <Award className="h-7 w-7 text-indigo-400" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400">Ready to Accelerate?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm md:text-base text-zinc-500 leading-relaxed max-w-md mx-auto"
          >
            Join thousands of teams who've transformed their workflow. Start for free, no credit card required.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <button
              onClick={user ? onGoToDashboard : onAuthScreenClick}
              className="px-10 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-2xl text-sm font-bold transition-all shadow-2xl shadow-indigo-600/25 active:scale-95 duration-200 cursor-pointer inline-flex items-center gap-2.5 btn-glow"
            >
              {user ? 'Go to Workspace' : 'Launch Free Workspace'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.04] py-16 px-6 md:px-12 mt-auto bg-[#05050b] relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Bolt className="h-3.5 w-3.5 text-white" />
              </div>
              <h3 className="text-base font-extrabold text-white tracking-tight">TaskVelocity</h3>
            </div>
            <p className="text-xs text-zinc-500 max-w-sm leading-relaxed">
              Engineered with extreme precision for high-velocity teams. Master your cognitive workspace, track development velocity, and ship key deliverables ahead of SLA timelines.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://github.com/rahulbirdi" 
                target="_blank" 
                rel="noreferrer" 
                className="h-8 w-8 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.05] hover:border-white/[0.1] flex items-center justify-center text-zinc-400 hover:text-indigo-400 transition-all duration-300"
              >
                <Github className="h-4 w-4" />
              </a>
              <a 
                href="https://www.linkedin.com/in/rahul-birdi-196b70317" 
                target="_blank" 
                rel="noreferrer" 
                className="h-8 w-8 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.05] hover:border-white/[0.1] flex items-center justify-center text-zinc-400 hover:text-indigo-400 transition-all duration-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Product links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-zinc-200 uppercase tracking-widest font-mono">Product</h4>
            <ul className="space-y-2 text-xs text-zinc-500 font-medium">
              <li><a href="#features" className="hover:text-indigo-400 transition-colors duration-200">Platform Features</a></li>
              <li><a href="#home" className="hover:text-indigo-400 transition-colors duration-200">Interactive Demo</a></li>
              <li><a href="#features" className="hover:text-indigo-400 transition-colors duration-200">SLA Tracking</a></li>
              <li><a href="#features" className="hover:text-indigo-400 transition-colors duration-200">Integrations</a></li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-zinc-200 uppercase tracking-widest font-mono">Stay Synchronized</h4>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Get development insights and feature updates delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="developer@agency.com" 
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] focus:bg-white/[0.04] text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/40 transition-all placeholder:text-zinc-650" 
              />
              <button 
                type="button" 
                className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl text-xs font-bold transition-all active:scale-95 duration-150 cursor-pointer shadow-lg shadow-indigo-600/20 btn-glow"
              >
                Join
              </button>
            </div>
            <p className="text-[10px] text-zinc-600">Enterprise workspace packages available.</p>
          </div>

        </div>

        {/* Bottom copyright section */}
        <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[11px] text-zinc-700 font-sans">
            © 2026 TaskVelocity Systems Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-[11px] text-zinc-500 font-medium">
            <a href="https://github.com/rahulbirdi" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
            <a href="https://github.com/rahulbirdi" className="hover:text-indigo-400 transition-colors">Terms of Service</a>
            <a href="https://github.com/rahulbirdi" className="hover:text-indigo-400 transition-colors">Security Overview</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

