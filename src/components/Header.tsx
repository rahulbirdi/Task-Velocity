/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Sparkles, 
  Check, 
  Loader2, 
  Moon, 
  Sun, 
  Trash2, 
  Plus,
  Wifi
} from 'lucide-react';
import { NotificationItem } from '../types';

interface HeaderProps {
  title: string;
  isSyncing: boolean;
  onSearch: (query: string) => void;
  onAddTaskClick: () => void;
  onThemeToggle: () => void;
  isDarkMode: boolean;
  user: any;
  onAuthClick: () => void;
  notifications: NotificationItem[];
  onReadNotification: (id: string) => void;
  onClearNotifications: () => void;
}

export default function Header({
  title,
  isSyncing,
  onSearch,
  onAddTaskClick,
  onThemeToggle,
  isDarkMode,
  user,
  onAuthClick,
  notifications,
  onReadNotification,
  onClearNotifications
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    onSearch(val);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  // Notification type colors
  const getNotificationStyle = (type: string, read: boolean) => {
    if (read) return 'bg-white/[0.01] border-white/[0.04] hover:bg-white/[0.03]';
    switch (type) {
      case 'success': return 'bg-emerald-500/[0.04] border-emerald-500/10 hover:bg-emerald-500/[0.08]';
      case 'warning': return 'bg-amber-500/[0.04] border-amber-500/10 hover:bg-amber-500/[0.08]';
      case 'alert': return 'bg-rose-500/[0.04] border-rose-500/10 hover:bg-rose-500/[0.08]';
      default: return 'bg-indigo-500/[0.04] border-indigo-500/10 hover:bg-indigo-500/[0.08]';
    }
  };

  return (
    <header className="h-16 shrink-0 bg-[#0c0c18]/90 backdrop-blur-xl border-b border-white/[0.04] flex items-center justify-between px-6 sticky top-0 z-40 select-none">
      {/* Left: Title & Sync Status */}
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-bold tracking-tight text-zinc-100">{title}</h1>
        {isSyncing && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/[0.08] border border-indigo-500/15">
            <Loader2 className="h-3 w-3 text-indigo-400 animate-spin" />
            <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider font-mono">Syncing</span>
          </div>
        )}
      </div>

      {/* Center: Search */}
      <div className="hidden md:flex items-center flex-1 max-w-sm mx-8 relative">
        <span className="absolute inset-y-0 left-3.5 flex items-center text-zinc-600">
          <Search className="h-3.5 w-3.5" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search tasks..."
          className="w-full bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.1] focus:border-indigo-500/40 text-zinc-200 text-xs rounded-xl py-2.5 pl-9 pr-4 transition-all focus:outline-none font-sans placeholder:text-zinc-600 input-premium"
        />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 relative">
        {/* Theme toggle */}
        <button
          onClick={onThemeToggle}
          title="Toggle Display Colors"
          className="h-9 w-9 flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.04] rounded-xl transition-all cursor-pointer"
        >
          {isDarkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="h-9 w-9 flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.04] rounded-xl transition-all relative cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 ring-2 ring-[#0c0c18] animate-pulse" />
            )}
          </button>

          {/* Notification panel */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-[#0f0f1a]/95 backdrop-blur-2xl border border-white/[0.06] rounded-2xl shadow-2xl shadow-black/40 p-4 overflow-hidden z-50 modal-enter">
              <div className="flex items-center justify-between border-b border-white/[0.05] pb-3 mb-3">
                <span className="text-xs font-semibold text-zinc-200 flex items-center gap-1.5">
                  <Wifi className="h-3.5 w-3.5 text-indigo-400" />
                  Notifications
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 bg-indigo-500/15 text-indigo-300 rounded-md text-[9px] font-bold">{unreadCount}</span>
                  )}
                </span>
                {notifications.length > 0 && (
                  <button
                    onClick={onClearNotifications}
                    className="text-[10px] text-zinc-500 hover:text-rose-400 flex items-center gap-1 cursor-pointer font-medium transition-colors"
                  >
                    <Trash2 className="h-3 w-3" /> Clear
                  </button>
                )}
              </div>

              <div className="space-y-1.5 max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="text-center py-8">
                    <Bell className="h-8 w-8 text-zinc-800 mx-auto mb-2" />
                    <p className="text-xs text-zinc-600">No notifications</p>
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => onReadNotification(n.id)}
                      className={`p-3 rounded-xl border transition-all text-left cursor-pointer ${getNotificationStyle(n.type, n.read)}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {!n.read && <div className="h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0 mt-0.5" />}
                          <p className={`text-xs font-semibold leading-tight ${n.read ? 'text-zinc-500' : 'text-zinc-200'}`}>{n.title}</p>
                        </div>
                        <span className="text-[9px] text-zinc-600 shrink-0 font-mono">
                          {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className={`text-[11px] mt-1 leading-normal font-sans ${n.read ? 'text-zinc-600' : 'text-zinc-400'} ${!n.read ? 'ml-3.5' : ''}`}>
                        {n.message}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <div className="text-center border-t border-white/[0.04] pt-2.5 mt-3">
                <p className="text-[10px] text-zinc-700 flex items-center justify-center gap-1">
                  <Sparkles className="h-3 w-3 text-indigo-600" /> Real-time sync active
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Add Task */}
        <button
          onClick={onAddTaskClick}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl text-xs font-semibold transition-all shadow-lg shadow-indigo-600/15 active:scale-95 duration-150 cursor-pointer btn-glow"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Task
        </button>

        {/* User profile */}
        {user ? (
          <div className="hidden sm:flex items-center gap-3 border-l border-white/[0.05] pl-4 ml-1">
            <div className="text-right">
              <span className="block text-xs font-semibold text-zinc-200 leading-none">{user.name}</span>
              <span className="text-[10px] text-zinc-600 leading-normal">{user.role}</span>
            </div>
            <img
              src={user.avatarUrl}
              referrerPolicy="no-referrer"
              alt={user.name}
              className="h-8 w-8 rounded-lg border border-indigo-500/20 object-cover"
            />
          </div>
        ) : (
          <button
            onClick={onAuthClick}
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 font-sans cursor-pointer pl-2 transition-colors"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}
