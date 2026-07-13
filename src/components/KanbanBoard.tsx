/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Task, TaskStatus } from '../types';
import { 
  CheckCircle, 
  Circle, 
  MoreHorizontal, 
  Check, 
  ArrowLeft, 
  ArrowRight,
  Sparkles,
  ClipboardList,
  AlertTriangle,
  GripVertical,
  Zap
} from 'lucide-react';

interface KanbanBoardProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onMoveTask: (taskId: string, newStatus: TaskStatus) => void;
}

export default function KanbanBoard({ tasks, onTaskClick, onMoveTask }: KanbanBoardProps) {
  const columns: { status: TaskStatus; label: string; gradient: string; dotColor: string; bgGlow: string }[] = [
    { status: 'TODO', label: 'TO DO', gradient: 'from-indigo-500 to-blue-500', dotColor: 'bg-indigo-400', bgGlow: 'bg-indigo-500/[0.03]' },
    { status: 'DOING', label: 'IN PROGRESS', gradient: 'from-violet-500 to-purple-500', dotColor: 'bg-violet-400', bgGlow: 'bg-violet-500/[0.03]' },
    { status: 'DONE', label: 'COMPLETED', gradient: 'from-emerald-500 to-teal-500', dotColor: 'bg-emerald-400', bgGlow: 'bg-emerald-500/[0.03]' }
  ];

  const getSubtasksRatio = (task: Task) => {
    if (!task.subtasks || task.subtasks.length === 0) return { text: '0 subtasks', ratio: 0, completed: 0, total: 0 };
    const completed = task.subtasks.filter(s => s.isCompleted).length;
    return {
      completed,
      total: task.subtasks.length,
      text: `${completed} of ${task.subtasks.length} subtasks`,
      ratio: completed / task.subtasks.length
    };
  };

  return (
    <div className="flex-1 flex flex-col min-h-[calc(100vh-4rem)] bg-[#08080f] select-none">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-indigo-600/[0.02] blur-[100px] rounded-full" />
      </div>

      <div className="flex-1 flex gap-5 overflow-x-auto p-6 relative z-10">
      {columns.map((col) => {
        const columnTasks = tasks.filter(t => t.status === col.status);

        return (
          <div 
            key={col.status} 
            className="flex-1 min-w-[290px] max-w-[380px] flex flex-col h-full shrink-0"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-2.5">
                <div className={`h-2 w-2 rounded-full ${col.dotColor} dot-pulse`} />
                <h3 className="text-[11px] font-bold text-zinc-300 uppercase tracking-[0.15em] font-mono">
                  {col.label}
                </h3>
                <span className="text-[10px] text-zinc-600 font-mono bg-white/[0.03] px-1.5 py-0.5 rounded-md border border-white/[0.04]">
                  {columnTasks.length}
                </span>
              </div>
              <button className="text-zinc-600 hover:text-zinc-300 cursor-pointer p-1 rounded-lg hover:bg-white/[0.04] transition-all">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>

            {/* Column drop zone */}
            <div 
              className={`flex-1 space-y-3 overflow-y-auto pb-12 pr-1 min-h-[300px] rounded-xl ${col.bgGlow} p-2 transition-colors`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const taskId = e.dataTransfer.getData('text/plain');
                if (taskId) onMoveTask(taskId, col.status);
              }}
            >
              {columnTasks.length === 0 ? (
                <div className="h-32 rounded-2xl border border-dashed border-white/[0.05] flex flex-col items-center justify-center text-center p-4 bg-white/[0.01]">
                  <ClipboardList className="h-5 w-5 text-zinc-800 mb-2" />
                  <p className="text-[10px] text-zinc-700 font-mono">Drop tasks here</p>
                </div>
              ) : (
                columnTasks.map((task) => {
                  const subStats = getSubtasksRatio(task);
                  const isDone = task.status === 'DONE';

                  // Priority styles
                  let priorityStyle = 'bg-zinc-800/50 text-zinc-500 border-zinc-700/50';
                  let priorityDot = 'bg-zinc-500';
                  if (task.priority === 'HIGH') {
                    priorityStyle = 'bg-rose-500/10 text-rose-400 border-rose-500/15';
                    priorityDot = 'bg-rose-400';
                  } else if (task.priority === 'MEDIUM') {
                    priorityStyle = 'bg-indigo-500/10 text-indigo-400 border-indigo-500/15';
                    priorityDot = 'bg-indigo-400';
                  } else if (task.priority === 'LOW') {
                    priorityStyle = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15';
                    priorityDot = 'bg-emerald-400';
                  }

                  return (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', task.id);
                        e.dataTransfer.effectAllowed = 'move';
                      }}
                      className="bg-[#0e0e1a] hover:bg-[#111122] border border-white/[0.04] hover:border-indigo-500/20 rounded-2xl p-5 shadow-lg shadow-black/20 hover:shadow-indigo-500/[0.05] transition-all duration-300 relative cursor-grab active:cursor-grabbing group min-h-[140px] flex flex-col justify-between card-shine"
                    >
                      {/* Top: Priority & Actions */}
                      <div className="space-y-3.5">
                        <div className="flex items-start justify-between gap-2.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onTaskClick(task);
                            }}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[9px] font-bold uppercase tracking-wider ${priorityStyle} transition-colors cursor-pointer`}
                          >
                            <div className={`h-1.5 w-1.5 rounded-full ${priorityDot}`} />
                            {task.priority || 'MEDIUM'}
                          </button>

                          {/* Move arrows */}
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            {col.status !== 'TODO' && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const prev = col.status === 'DONE' ? 'DOING' : 'TODO';
                                  onMoveTask(task.id, prev);
                                }}
                                title="Move Left"
                                className="h-6 w-6 bg-white/[0.03] text-zinc-500 hover:text-white hover:bg-white/[0.08] rounded-lg flex items-center justify-center transition-all border border-white/[0.05] cursor-pointer"
                              >
                                <ArrowLeft className="h-3 w-3" />
                              </button>
                            )}
                            {col.status !== 'DONE' && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const next = col.status === 'TODO' ? 'DOING' : 'DONE';
                                  onMoveTask(task.id, next);
                                }}
                                title="Move Right"
                                className="h-6 w-6 bg-white/[0.03] text-zinc-500 hover:text-white hover:bg-white/[0.08] rounded-lg flex items-center justify-center transition-all border border-white/[0.05] cursor-pointer"
                              >
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Task Title */}
                        <h4 
                          onClick={() => onTaskClick(task)}
                          className="text-[13px] font-semibold leading-relaxed text-zinc-200 hover:text-white transition-colors cursor-pointer"
                        >
                          {task.title}
                        </h4>
                      </div>

                      {/* Progress */}
                      <div className="mt-4 space-y-2">
                        {isDone ? (
                          <div 
                            onClick={() => onTaskClick(task)}
                            className="flex items-center gap-2 text-[10px] font-semibold text-emerald-400 font-mono cursor-pointer"
                          >
                            <div className="h-5 w-5 bg-emerald-500/10 rounded-lg flex items-center justify-center border border-emerald-500/20">
                              <Check className="h-3 w-3" />
                            </div>
                            <span>{subStats.text}</span>
                          </div>
                        ) : (
                          <div 
                            onClick={() => onTaskClick(task)}
                            className="space-y-2 cursor-pointer"
                          >
                            <span className="text-[10px] text-zinc-500 font-mono block">
                              {subStats.text}
                            </span>
                            {subStats.total > 0 && (
                              <div className="w-full bg-white/[0.04] h-1.5 rounded-full overflow-hidden">
                                <div 
                                  style={{ width: `${subStats.ratio * 100}%` }}
                                  className={`h-full rounded-full transition-all duration-500 progress-bar-animated ${
                                    col.status === 'DOING' 
                                      ? 'bg-gradient-to-r from-violet-500 to-indigo-500' 
                                      : 'bg-gradient-to-r from-indigo-500 to-blue-500'
                                  }`}
                                />
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="mt-4 pt-3.5 border-t border-white/[0.04] flex items-center justify-between gap-2.5">
                        <span className="text-[9px] text-zinc-700 font-mono">
                          #{task.id.slice(5, 10).toUpperCase()}
                        </span>
                        {task.assignee ? (
                          <div 
                            onClick={() => onTaskClick(task)}
                            title={`${task.assignee.name} (${task.assignee.role})`}
                            className="flex items-center gap-1.5 bg-white/[0.03] px-2 py-1 rounded-lg border border-white/[0.04] cursor-pointer hover:border-indigo-500/15 transition-colors"
                          >
                            <img
                              src={task.assignee.avatarUrl}
                              referrerPolicy="no-referrer"
                              alt={task.assignee.name}
                              className="h-4 w-4 rounded-md border border-indigo-500/10 object-cover"
                            />
                            <span className="text-[9px] font-medium text-zinc-500 truncate font-sans max-w-[64px]">
                              {task.assignee.name.split(' ')[0]}
                            </span>
                          </div>
                        ) : (
                          <span 
                            onClick={() => onTaskClick(task)}
                            className="text-[9px] text-zinc-700 font-sans cursor-pointer hover:text-zinc-400 transition-colors"
                          >
                            Unassigned
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
      </div>

      {/* Footer instructions */}
      <div className="py-3.5 px-6 border-t border-white/[0.03] bg-[#0a0a14]/80 backdrop-blur-sm flex justify-between items-center text-[11px] text-zinc-700 font-sans">
        <span className="flex items-center gap-1.5">
          <Zap className="h-3 w-3 text-indigo-600" />
          Click "+ Add Task" to create a new task
        </span>
        <span>Drag and drop to reorder</span>
      </div>
    </div>
  );
}
