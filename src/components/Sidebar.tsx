/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Board } from '../types';
import { 
  Briefcase, 
  Layers, 
  Layout, 
  Flame, 
  HelpCircle, 
  Settings, 
  Plus, 
  FolderLock,
  ChevronRight,
  LogOut,
  UserCheck
} from 'lucide-react';

interface SidebarProps {
  boards: Board[];
  activeBoardId: string;
  onSelectBoard: (id: string) => void;
  onCreateBoardClick: () => void;
  onSettingsClick: () => void;
  onAuthScreenClick: () => void;
  onLogoutClick: () => void;
  currentScreen: string;
  onNavigate: (screen: string) => void;
  user: any;
}

export default function Sidebar({
  boards,
  activeBoardId,
  onSelectBoard,
  onCreateBoardClick,
  onSettingsClick,
  onAuthScreenClick,
  onLogoutClick,
  currentScreen,
  onNavigate,
  user
}: SidebarProps) {
  return (
    <aside className="w-64 bg-zinc-950 dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex flex-col h-full overflow-y-auto shrink-0 select-none">
      {/* Workspace Branding: Styled to replicate Vantage.io from Design Theme */}
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-indigo-600/20">
            T
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight text-zinc-800 dark:text-zinc-100 uppercase">Task Velocity</h2>
            <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">TaskVelocity Engine</p>
          </div>
        </div>


      </div>

      {/* Main Boards Navigation */}
      <div className="flex-1 py-5 px-4 space-y-5">
        <div>
          <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-3 px-2">
            Views
          </span>
          <div className="space-y-1">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all ${
                currentScreen === 'dashboard'
                  ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 font-medium'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/40'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Layers className="h-3.5 w-3.5" />
                All Boards
              </span>
              <ChevronRight className="h-3 w-3 opacity-60" />
            </button>
          </div>
        </div>

        <div>
          <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-3 px-2">
            Workspace Boards
          </span>
          <div className="space-y-1 max-h-48 overflow-y-auto">
            {boards.map((board) => {
              let icon = <Layout className="h-3.5 w-3.5 opacity-70" />;
              if (board.status === 'Urgent') icon = <Flame className="h-3.5 w-3.5 text-rose-500 opacity-90" />;
              if (board.status === 'Archived') icon = <FolderLock className="h-3.5 w-3.5 text-zinc-500" />;
              if (board.status === 'Planning') icon = <Briefcase className="h-3.5 w-3.5 text-amber-500 opacity-80" />;

              const isBoardActive = currentScreen === 'kanban' && activeBoardId === board.id;

              return (
                <button
                  key={board.id}
                  onClick={() => {
                    onSelectBoard(board.id);
                    onNavigate('kanban');
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-left transition-all group ${
                    isBoardActive
                      ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                      : 'text-zinc-650 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/30'
                  }`}
                >
                  <span className={`${isBoardActive ? 'text-white' : 'text-zinc-400 dark:text-zinc-500 group-hover:text-indigo-500 transition-colors'}`}>
                    {icon}
                  </span>
                  <span className="truncate flex-1">{board.name}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={onCreateBoardClick}
            className="w-full mt-3 flex items-center justify-center gap-1.5 px-3 py-2 bg-transparent hover:bg-indigo-500/5 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 border-dashed rounded-xl font-medium text-xs transition-colors cursor-pointer"
          >
            <Plus className="h-3 w-3" />
            Create New Board
          </button>
        </div>
      </div>

      {/* User Session and Global Controls */}
      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3.5">
        {user ? (
          <div className="bg-zinc-100 dark:bg-zinc-900/50 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800/50 space-y-2">
            <div className="flex items-center gap-2.5">
              <img
                src={user.avatarUrl}
                referrerPolicy="no-referrer"
                alt={user.name}
                className="h-7 w-7 rounded-full border border-indigo-500/20 object-cover"
              />
              <div className="truncate flex-1">
                <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate">{user.name}</p>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate">{user.role}</p>
              </div>
            </div>
            <button
              onClick={onLogoutClick}
              className="w-full flex items-center justify-center gap-1 py-1.5 bg-rose-550/10 hover:bg-rose-500/10 text-rose-500 rounded-lg text-[10px] font-semibold transition-all"
            >
              <LogOut className="h-2.5 w-2.5" />
              Sign Out Session
            </button>
          </div>
        ) : (
          <button
            onClick={onAuthScreenClick}
            className="w-full flex items-center justify-center gap-1.5 py-2 bg-indigo-600/10 hover:bg-indigo-600/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 rounded-xl font-semibold text-xs transition-all cursor-pointer"
          >
            <UserCheck className="h-3 w-3" />
            Profile Integration
          </button>
        )}

        <div className="space-y-0.5">
          <button
            onClick={onSettingsClick}
            className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/30 text-left transition-colors"
          >
            <Settings className="h-3.5 w-3.5" />
            Configuration Panel
          </button>
          <button
            onClick={() => onNavigate('landing')}
            className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/30 text-left transition-colors"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            Launch Gateway
          </button>
        </div>
      </div>
    </aside>
  );
}
