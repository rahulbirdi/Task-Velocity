/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, Mail, Lock, UserPlus, KeyRound, Bolt } from 'lucide-react';

interface SignUpScreenProps {
  onRegisterSuccess: (user: any, token: string) => void;
  onCancel: () => void;
  onSwitchToSignIn: () => void;
}

export default function SignUpScreen({ onRegisterSuccess, onCancel, onSwitchToSignIn }: SignUpScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Product Engineer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      onRegisterSuccess(data.user, data.token);
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError('');
    setLoading(true);
    try {
      const mockGoogleProfile = {
        name: name || 'New User',
        email: email || 'user@gmail.com',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        role: role || 'Product Engineer'
      };

      const response = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mockGoogleProfile),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Google Sign-Up failed');
      }

      onRegisterSuccess(data.user, data.token);
    } catch (err: any) {
      setError(err.message || 'Google account registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07070e] text-zinc-100 font-sans flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden select-none noise-overlay">
      {/* Ambient floating orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-5">
        <div className="absolute top-[10%] left-[15%] w-[400px] h-[400px] rounded-full bg-emerald-600/[0.03] blur-[100px] animate-float-slow" />
        <div className="absolute bottom-[10%] right-[15%] w-[400px] h-[400px] rounded-full bg-indigo-600/[0.04] blur-[100px] animate-float-medium" />
      </div>

      <div className="max-w-md w-full space-y-8 bg-white/[0.02] backdrop-blur-xl p-8 rounded-3xl relative z-10 border border-white/[0.08] shadow-2xl">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 mb-2 border border-emerald-500/20 shadow-lg shadow-emerald-500/10">
            <UserPlus className="h-6 w-6" />
          </div>
          <h2 className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400">
            Create your account
          </h2>
          <p className="text-xs text-zinc-400 font-medium">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToSignIn}
              className="font-bold text-emerald-400 hover:text-emerald-300 hover:underline transition-all cursor-pointer"
            >
              Sign in instead
            </button>
          </p>
        </div>

        {/* Error display */}
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-3.5 rounded-xl text-xs font-mono">
            {error}
          </div>
        )}

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 font-mono">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-500">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/[0.08] focus:border-emerald-500/50 rounded-xl text-zinc-100 placeholder:text-zinc-600 focus:outline-none transition-colors duration-200 text-sm font-sans"
                  placeholder="e.g. Rahul Birdi"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 font-mono">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-500">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/[0.08] focus:border-emerald-500/50 rounded-xl text-zinc-100 placeholder:text-zinc-600 focus:outline-none transition-colors duration-200 text-sm font-sans"
                  placeholder="name@taskvelocity.com"
                />
              </div>
            </div>

            {/* Password Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 font-mono">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-500">
                    <Lock className="h-4 w-4" />
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/[0.08] focus:border-emerald-500/50 rounded-xl text-zinc-100 placeholder:text-zinc-600 focus:outline-none transition-colors duration-200 text-sm font-sans"
                    placeholder="Min. 6 chars"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 font-mono">
                  Confirm
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-500">
                    <Lock className="h-4 w-4" />
                  </span>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/[0.08] focus:border-emerald-500/50 rounded-xl text-zinc-100 placeholder:text-zinc-600 focus:outline-none transition-colors duration-200 text-sm font-sans"
                    placeholder="Re-enter password"
                  />
                </div>
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 font-mono">
                Designated Role
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-500">
                  <Bolt className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-black/40 border border-white/[0.08] focus:border-emerald-500/50 rounded-xl text-zinc-100 placeholder:text-zinc-600 focus:outline-none transition-colors duration-200 text-sm font-sans"
                  placeholder="e.g. Product Engineer"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 py-3.5 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-150 active:scale-95 disabled:opacity-50 cursor-pointer shadow-lg shadow-emerald-600/25 btn-glow"
            >
              <KeyRound className="h-4 w-4" />
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

            {/* Divider */}
            <div className="relative my-4 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/[0.08]"></div>
              </div>
              <span className="relative px-3 bg-[#0c0c18] text-[9px] text-zinc-500 font-bold select-none uppercase tracking-widest font-mono">
                OR
              </span>
            </div>

            {/* Google Sign-Up */}
            <button
              type="button"
              onClick={handleGoogleSignUp}
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 py-3 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-200 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-150 active:scale-95 cursor-pointer"
            >
              <svg className="h-4 w-4 mr-1" viewBox="0 0 24 24" fill="none">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.81-2.6-2.52-4.53-3.83-4.53z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  fill="#EA4335"
                />
              </svg>
              Sign up with Google
            </button>

            {/* Cancel */}
            <button
              type="button"
              onClick={onCancel}
              className="w-full py-2.5 text-xs text-zinc-500 hover:text-zinc-300 hover:underline transition-colors duration-150 cursor-pointer block text-center"
            >
              Continue without authentication
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
