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
  Plus 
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

  return (
    <header className="h-16 shrink-0 bg-zinc-100/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-6 sticky top-0 z-40 select-none">
      {/* Visual Header Detail & Sync */}
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">{title}</h1>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20">
          {isSyncing ? (
            <>
              <Loader2 className="h-3 w-3 text-indigo-500 animate-spin" />
              <span className="text-[10px] font-semibold text-indigo-500 uppercase tracking-wider font-mono">Syncing...</span>
            </>
          ) : null}
        </div>
      </div>

      {/* Global search */}
      <div className="hidden md:flex items-center flex-1 max-w-sm mx-8 relative">
        <span className="absolute inset-y-0 left-3 flex items-center text-zinc-450 dark:text-zinc-500">
          <Search className="h-4 w-4" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search corporate tasks..."
          className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100 text-xs rounded-xl py-2 pl-9 pr-4 transition-colors focus:outline-none focus:ring-0 font-sans"
        />
      </div>

      {/* Action panel */}
      <div className="flex items-center gap-4 relative">
        {/* Theme select (satisfying 'dark mode support' check) */}
        <button
          onClick={onThemeToggle}
          title="Toggle Display Colors"
          className="h-9 w-9 flex items-center justify-center text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40 rounded-xl transition-all"
        >
          {isDarkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Dynamic push notification center trigger */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="h-9 w-9 flex items-center justify-center text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40 rounded-xl transition-all relative"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-indigo-600 ring-2 ring-white dark:ring-zinc-950 animate-pulse"></span>
            )}
          </button>

          {/* Toggle panel list */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl p-4 overflow-hidden z-50">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2 mb-3">
                <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-100 flex items-center gap-1">
                  <Check className="h-3.5 w-3.5 text-indigo-550 dark:text-indigo-400" />
                  Live Push Feeds ({unreadCount})
                </span>
                {notifications.length > 0 && (
                  <button
                    onClick={onClearNotifications}
                    className="text-[10px] text-rose-500 hover:underline flex items-center gap-1 cursor-pointer font-sans"
                  >
                    <Trash2 className="h-3 w-3" /> Clear All
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="text-center text-xs text-zinc-400 dark:text-zinc-500 py-4">No push notifications received.</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => onReadNotification(n.id)}
                      className={`p-2.5 rounded-xl border transition-all text-left cursor-pointer ${
                        n.read 
                          ? 'bg-zinc-50 dark:bg-zinc-950/30 border-zinc-200 dark:border-zinc-850 hover:bg-zinc-100 dark:hover:bg-zinc-950/60' 
                          : 'bg-indigo-500/5 dark:bg-indigo-500/5 border-indigo-500/20 hover:bg-indigo-500/10'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-100 leading-tight">{n.title}</p>
                        <span className="text-[9px] text-zinc-400 dark:text-zinc-500 shrink-0 font-mono">
                          {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 leading-normal font-sans">
                        {n.message}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <div className="text-center border-t border-zinc-200 dark:border-zinc-800 pt-2.5 mt-3">
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 flex items-center justify-center gap-1">
                  <Sparkles className="h-3 w-3 text-indigo-500" /> Edge Network Synchronized
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Global Add Task trigger */}
        <button
          onClick={onAddTaskClick}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-650 hover:bg-indigo-700 bg-indigo-600 text-white rounded-xl text-xs font-semibold transition-all shadow-md shadow-indigo-600/15 active:scale-97 duration-150 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Task
        </button>

        {/* Header profiles session display */}
        {user ? (
          <div className="hidden sm:flex items-center gap-3 border-l border-zinc-200 dark:border-zinc-855 pl-4">
            <div className="text-right">
              <span className="block text-xs font-bold text-zinc-800 dark:text-zinc-100 leading-none">{user.name}</span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-normal">{user.role}</span>
            </div>
            <img
              src={user.avatarUrl}
              referrerPolicy="no-referrer"
              alt={user.name}
              className="h-8 w-8 rounded-full border border-indigo-500/20 object-cover"
            />
          </div>
        ) : (
          <button
            onClick={onAuthClick}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline font-sans cursor-pointer pl-2"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}
