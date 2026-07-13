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
  UserCheck,
  Bolt,
  Compass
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
    <aside className="w-[272px] bg-[#0a0a14]/95 backdrop-blur-xl border-r border-white/[0.04] flex flex-col h-full overflow-y-auto shrink-0 select-none">
      {/* Workspace Branding */}
      <div className="p-6 border-b border-white/[0.04]">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Bolt className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight text-zinc-100">Task Velocity</h2>
            <p className="text-[10px] text-zinc-600 font-medium">Workflow Engine v2.0</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 py-5 px-3.5 space-y-6">
        <div>
          <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest block mb-2.5 px-2.5">
            Navigation
          </span>
          <div className="space-y-1">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all duration-200 ${
                currentScreen === 'dashboard'
                  ? 'bg-gradient-to-r from-indigo-500/15 to-violet-500/10 text-indigo-300 border border-indigo-500/15 font-semibold sidebar-active'
                  : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.03]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Layers className="h-3.5 w-3.5" />
                All Boards
              </span>
              <ChevronRight className="h-3 w-3 opacity-40" />
            </button>
          </div>
        </div>

        <div>
          <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest block mb-2.5 px-2.5">
            Workspace Boards
          </span>
          <div className="space-y-1 max-h-52 overflow-y-auto pr-0.5">
            {boards.map((board) => {
              let icon = <Layout className="h-3.5 w-3.5 opacity-60" />;
              if (board.status === 'Urgent') icon = <Flame className="h-3.5 w-3.5 text-rose-400" />;
              if (board.status === 'Archived') icon = <FolderLock className="h-3.5 w-3.5 text-zinc-500" />;
              if (board.status === 'Planning') icon = <Briefcase className="h-3.5 w-3.5 text-amber-400" />;

              const isBoardActive = currentScreen === 'kanban' && activeBoardId === board.id;

              return (
                <button
                  key={board.id}
                  onClick={() => {
                    onSelectBoard(board.id);
                    onNavigate('kanban');
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs text-left transition-all duration-200 group ${
                    isBoardActive
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-lg shadow-indigo-500/15'
                      : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.03]'
                  }`}
                >
                  <span className={`${isBoardActive ? 'text-white/80' : 'group-hover:text-indigo-400 transition-colors'}`}>
                    {icon}
                  </span>
                  <span className="truncate flex-1">{board.name}</span>
                  {isBoardActive && (
                    <div className="h-1.5 w-1.5 rounded-full bg-white/60 dot-pulse" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={onCreateBoardClick}
            className="w-full mt-3 flex items-center justify-center gap-1.5 px-3 py-2.5 bg-transparent hover:bg-indigo-500/[0.06] text-indigo-400 border border-indigo-500/15 border-dashed hover:border-indigo-500/30 rounded-xl font-medium text-xs transition-all cursor-pointer"
          >
            <Plus className="h-3 w-3" />
            Create New Board
          </button>
        </div>
      </div>

      {/* User Session */}
      <div className="p-3.5 border-t border-white/[0.04] space-y-3">
        {user ? (
          <div className="bg-white/[0.02] p-3.5 rounded-xl border border-white/[0.04] space-y-2.5">
            <div className="flex items-center gap-2.5">
              <img
                src={user.avatarUrl}
                referrerPolicy="no-referrer"
                alt={user.name}
                className="h-8 w-8 rounded-lg border border-indigo-500/20 object-cover"
              />
              <div className="truncate flex-1">
                <p className="text-xs font-semibold text-zinc-200 truncate">{user.name}</p>
                <p className="text-[10px] text-zinc-600 truncate">{user.role}</p>
              </div>
            </div>
            <button
              onClick={onLogoutClick}
              className="w-full flex items-center justify-center gap-1.5 py-2 bg-rose-500/[0.06] hover:bg-rose-500/[0.12] text-rose-400 border border-rose-500/10 hover:border-rose-500/20 rounded-lg text-[10px] font-semibold transition-all cursor-pointer"
            >
              <LogOut className="h-2.5 w-2.5" />
              Sign Out
            </button>
          </div>
        ) : (
          <button
            onClick={onAuthScreenClick}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-gradient-to-r from-indigo-600/15 to-violet-600/10 hover:from-indigo-600/20 hover:to-violet-600/15 text-indigo-300 border border-indigo-500/15 rounded-xl font-semibold text-xs transition-all cursor-pointer"
          >
            <UserCheck className="h-3 w-3" />
            Sign In
          </button>
        )}

        <div className="space-y-0.5">
          <button
            onClick={onSettingsClick}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-zinc-600 hover:text-zinc-300 hover:bg-white/[0.03] text-left transition-all"
          >
            <Settings className="h-3.5 w-3.5" />
            Settings
          </button>
          <button
            onClick={() => onNavigate('landing')}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-zinc-600 hover:text-zinc-300 hover:bg-white/[0.03] text-left transition-all"
          >
            <Compass className="h-3.5 w-3.5" />
            Home
          </button>
        </div>
      </div>
    </aside>
  );
}
