/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Board, Task } from '../types';
import { 
  Plus, 
  ExternalLink,
  Flame, 
  Eye,
  CheckCircle,
  Archive,
  BarChart2,
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';

interface DashboardOverviewProps {
  boards: Board[];
  tasks: Task[];
  onSelectBoard: (boardId: string) => void;
  onCreateBoardClick: () => void;
  onNavigate: (screen: string) => void;
}

export default function DashboardOverview({
  boards,
  tasks,
  onSelectBoard,
  onCreateBoardClick,
  onNavigate
}: DashboardOverviewProps) {

  // Calculate high-fidelity metadata for each board based on raw tasks
  const getBoardStats = (boardId: string) => {
    const boardTasks = tasks.filter(t => t.boardId === boardId);
    const total = boardTasks.length;
    const completed = boardTasks.filter(t => t.status === 'DONE').length;
    
    // Default columns count depending on complexity
    let cols = 3;
    if (boardId === 'board_roadmap') cols = 3;
    else if (boardId === 'board_portal') cols = 6;
    else if (boardId === 'board_mobile') cols = 4;
    else if (boardId === 'board_security') cols = 3;
    else if (boardId === 'board_legacy') cols = 5;

    return { total, completed, cols };
  };

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-50 dark:bg-zinc-950 p-6 space-y-8 select-none">
      {/* Header Info Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Workspace Overview</p>
          <h2 className="text-xl md:text-2xl font-bold text-zinc-800 dark:text-zinc-100">Monitor project velocity across {boards.length} active boards</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Engineering team performance is currently tracking <span className="text-indigo-600 dark:text-indigo-400 font-bold">12% above</span> quarterly key metrics. All system indices are fully responsive.
          </p>
        </div>


      </div>

      {/* Grid of Board Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {boards.map((board) => {
          const stats = getBoardStats(board.id);
          
          // Style pills according to board status
          let statusPill = (
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-[9px] font-bold uppercase tracking-wider">
              {board.status || 'Active'}
            </span>
          );
          if (board.status === 'Urgent') {
            statusPill = (
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-500 dark:text-rose-450 border border-rose-500/20 text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Flame className="h-2.5 w-2.5 fill-rose-500 animate-pulse" /> Urgent
              </span>
            );
          } else if (board.status === 'Archived') {
            statusPill = (
              <span className="px-2.5 py-0.5 rounded-full bg-zinc-200/50 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-750 text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Archive className="h-2.5 w-2.5" /> Archived
              </span>
            );
          } else if (board.status === 'Planning') {
            statusPill = (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-[9px] font-bold uppercase tracking-wider">
                Planning
              </span>
            );
          }

          return (
            <div
              key={board.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between glow-card hover:border-indigo-500/40 transition-all duration-300 relative group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  {statusPill}
                  <div className="h-2 w-2 rounded-full bg-indigo-550/20"></div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-zinc-850 dark:text-zinc-150">{board.name}</h3>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 tracking-normal font-sans line-clamp-2 mt-1 min-h-[32px]">
                    {board.description || 'Sprint mappings and operational backlogs.'}
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-zinc-100 dark:border-zinc-800/50 pt-4 text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
                  <div className="flex justify-between">
                    <span>Columns</span>
                    <span className="text-zinc-800 dark:text-zinc-200 font-semibold">{stats.cols} Columns</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Task Scope</span>
                    <span className="text-zinc-800 dark:text-zinc-200 font-semibold">{stats.total} Tasks • {stats.completed} Completed</span>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <button
                  onClick={() => {
                    onSelectBoard(board.id);
                    onNavigate('kanban');
                  }}
                  className="w-full py-2 bg-zinc-50 hover:bg-indigo-600 hover:text-white dark:bg-zinc-950 dark:hover:bg-indigo-650 dark:hover:text-white border border-zinc-200 dark:border-zinc-800/60 hover:border-indigo-600 text-zinc-705 dark:text-zinc-300 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 group cursor-pointer"
                >
                  View Board
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}

        {/* Create New Board Grid Card Widget */}
        <button
          onClick={onCreateBoardClick}
          className="bg-transparent dark:bg-zinc-950/20 hover:bg-zinc-100 dark:hover:bg-zinc-900/30 border border-indigo-500/20 border-dashed rounded-2xl p-5 flex flex-col items-center justify-center text-center group min-h-[220px] transition-all duration-300 cursor-pointer"
        >
          <div className="h-10 w-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300 border border-indigo-500/15">
            <Plus className="h-5 w-5" />
          </div>
          <span className="text-xs font-bold text-zinc-800 dark:text-zinc-100 mt-3.5 block">Create New Board</span>
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-sans px-6 mt-1.5 leading-normal">
            Start a new corporate workspace utilizing preconfigured templates or clear boards.
          </span>
        </button>
      </div>

      {/* Analytics Statistics Panel matching image 4 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        {/* Velocity Bar Chart */}
        <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 p-5 rounded-2xl relative space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-150 dark:border-zinc-800/50 pb-3">
            <div className="flex items-center gap-2">
              <BarChart2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-bold text-zinc-800 dark:text-zinc-100 uppercase tracking-wider">Velocity Trend</span>
            </div>
            <div className="flex items-center gap-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 rounded-lg text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 font-sans">
              <Calendar className="h-3 w-3 mr-0.5" /> Last 7 Days
            </div>
          </div>

          {/* Svg dynamic bar chart */}
          <div className="h-56 w-full flex items-end justify-between px-4 pt-4 select-none relative">
            {/* Background gridlines */}
            <div className="absolute inset-x-0 top-1/4 border-t border-zinc-100 dark:border-zinc-800/40"></div>
            <div className="absolute inset-x-0 top-2/4 border-t border-zinc-100 dark:border-zinc-800/40"></div>
            <div className="absolute inset-x-0 top-3/4 border-t border-zinc-100 dark:border-zinc-800/40"></div>

            {/* Bars conforming to Image 4 */}
            {[
              { day: 'Mon', value: 45, isHighlight: false },
              { day: 'Tue', value: 30, isHighlight: false },
              { day: 'Wed', value: 65, isHighlight: false },
              { day: 'Thu', value: 50, isHighlight: false },
              { day: 'Fri', value: 85, isHighlight: false },
              { day: 'Sat', value: 92, isHighlight: true }, // Highlighted purple bar matching image 4
              { day: 'Sun', value: 75, isHighlight: false }
            ].map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center group relative z-10 mx-1.5">
                {/* Floating tooltip label on hover */}
                <span className="absolute -top-7 opacity-0 group-hover:opacity-100 bg-zinc-50 dark:bg-zinc-950 text-zinc-850 dark:text-zinc-100 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 transition-opacity duration-150 shadow-md">
                  {bar.value}%
                </span>
                
                {/* Visual animated bar */}
                <div 
                  style={{ height: `${bar.value * 1.5}px` }}
                  className={`w-full max-w-[28px] rounded-t-md transition-all duration-500 cursor-pointer ${
                    bar.isHighlight 
                      ? 'bg-indigo-600 dark:bg-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.3)]' 
                      : 'bg-zinc-200 dark:bg-zinc-850 hover:bg-zinc-300 dark:hover:bg-zinc-800'
                  }`}
                />
                
                <span className="text-[10px] font-semibold text-zinc-400 dark:text-zinc-500 font-sans mt-2.5">
                  {bar.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Insights Sidebar Card matching image 4 */}
        <div className="lg:col-span-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 p-5 rounded-2xl flex flex-col justify-between space-y-4">
          <div className="border-b border-zinc-150 dark:border-zinc-800/50 pb-3">
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-100 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-indigo-500" />
              Quick Insights
            </span>
          </div>

          <div className="flex-1 space-y-4 py-1.5 text-xs">
            <div className="flex items-center justify-between p-2.5 bg-rose-500/5 border border-rose-500/10 rounded-xl">
              <span className="text-zinc-500 dark:text-zinc-400 font-medium">Bottlenecks</span>
              <span className="text-rose-650 dark:text-rose-400 font-bold font-mono px-2 py-0.5 bg-rose-500/10 rounded-lg">2 Detected</span>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
              <span className="text-zinc-500 dark:text-zinc-400 font-medium">On Schedule</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-bold font-mono">92%</span>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
              <span className="text-zinc-500 dark:text-zinc-400 font-medium">Team Bandwidth</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">High</span>
            </div>
          </div>

          <div className="border-t border-zinc-150 dark:border-zinc-800/50 pt-4">
            <button
              onClick={() => onNavigate('landing')}
              className="w-full flex items-center justify-center gap-1 py-1.5 text-indigo-650 dark:text-indigo-400 hover:text-indigo-700 text-xs font-semibold hover:underline cursor-pointer transition-colors"
            >
              View Full Report <ExternalLink className="h-3 w-3 ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
