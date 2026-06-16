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
  AlertTriangle
} from 'lucide-react';

interface KanbanBoardProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onMoveTask: (taskId: string, newStatus: TaskStatus) => void;
}

export default function KanbanBoard({ tasks, onTaskClick, onMoveTask }: KanbanBoardProps) {
  const columns: { status: TaskStatus; label: string; color: string }[] = [
    { status: 'TODO', label: 'TODO', color: 'bg-indigo-400' },
    { status: 'DOING', label: 'DOING', color: 'bg-primary' },
    { status: 'DONE', label: 'DONE', color: 'bg-emerald-400' }
  ];

  const getSubtasksRatio = (task: Task) => {
    if (!task.subtasks || task.subtasks.length === 0) return { text: '0 subtasks', ratio: 0 };
    const completed = task.subtasks.filter(s => s.isCompleted).length;
    return {
      completed,
      total: task.subtasks.length,
      text: `${completed} of ${task.subtasks.length} subtasks`,
      ratio: completed / task.subtasks.length
    };
  };

  return (
    <div className="flex-1 flex flex-col min-h-[calc(100vh-4rem)] bg-zinc-50 dark:bg-zinc-950 select-none">
      <div className="flex-1 flex gap-6 overflow-x-auto p-6">
      {columns.map((col) => {
        const columnTasks = tasks.filter(t => t.status === col.status);

        return (
          <div 
            key={col.status} 
            className="flex-1 min-w-[280px] max-w-[360px] flex flex-col h-full shrink-0"
          >
            {/* Column Header matching Image 1 */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-2.5">
                <div className={`h-2.5 w-2.5 rounded-full ${col.color === 'bg-primary' ? 'bg-indigo-600' : col.color}`}></div>
                <h3 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-widest font-mono">
                  {col.label} ({columnTasks.length})
                </h3>
              </div>
              <button className="text-zinc-400 dark:text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer p-1">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>

            {/* Column list of tasks */}
            <div 
              className="flex-1 space-y-4 overflow-y-auto pb-12 pr-1 min-h-[300px]"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const taskId = e.dataTransfer.getData('text/plain');
                if (taskId) onMoveTask(taskId, col.status);
              }}
            >
              {columnTasks.length === 0 ? (
                <div className="h-28 rounded-2xl border-2 border-zinc-200 dark:border-zinc-850/60 border-dashed flex flex-col items-center justify-center text-center p-4 bg-transparent">
                  <ClipboardList className="h-5 w-5 text-zinc-400 dark:text-zinc-650 mb-2" />
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono">No tasks assigned here</p>
                </div>
              ) : (
                columnTasks.map((task) => {
                  const subStats = getSubtasksRatio(task);
                  const isDone = task.status === 'DONE';

                  // Priority pill styles
                  let priorityColor = 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700';
                  if (task.priority === 'HIGH') priorityColor = 'bg-rose-500/10 text-rose-500 dark:text-rose-400 border-rose-550/20';
                  else if (task.priority === 'MEDIUM') priorityColor = 'bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 border-indigo-505/25';
                  else if (task.priority === 'LOW') priorityColor = 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-555/20';

                  return (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', task.id);
                        e.dataTransfer.effectAllowed = 'move';
                      }}
                      className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500/40 rounded-2xl p-5 shadow-sm hover:shadow-indigo-500/5 transition-all duration-300 relative cursor-grab active:cursor-grabbing group min-h-[140px] flex flex-col justify-between"
                    >
                      {/* Top stats and visual indicators */}
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2.5">
                          {/* Priority Pill */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onTaskClick(task);
                            }}
                            className={`px-2 py-0.5 rounded-md border text-[9px] font-bold uppercase tracking-wider ${priorityColor}`}
                          >
                            {task.priority || 'MEDIUM'}
                          </button>

                          {/* Quick navigation arrows (highly satisfying for mobile/responsive workflow touch states) */}
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {col.status !== 'TODO' && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const prev = col.status === 'DONE' ? 'DOING' : 'TODO';
                                  onMoveTask(task.id, prev);
                                }}
                                title="Move Column Left"
                                className="h-5 w-5 bg-zinc-50 dark:bg-zinc-950 text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded flex items-center justify-center transition-colors border border-zinc-200 dark:border-zinc-800 cursor-pointer"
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
                                title="Move Column Right"
                                className="h-5 w-5 bg-zinc-50 dark:bg-zinc-950 text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded flex items-center justify-center transition-colors border border-zinc-200 dark:border-zinc-800 cursor-pointer"
                              >
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Task Title */}
                        <h4 
                          onClick={() => onTaskClick(task)}
                          className="text-xs font-semibold leading-relaxed text-zinc-800 dark:text-zinc-150 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
                        >
                          {task.title}
                        </h4>
                      </div>

                      {/* Middle layout: Progress bars or check indications */}
                      <div className="mt-4 space-y-2">
                        {isDone ? (
                          <div 
                            onClick={() => onTaskClick(task)}
                            className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 font-mono cursor-pointer"
                          >
                            <div className="h-4.5 w-4.5 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/25">
                              <Check className="h-3 w-3" />
                            </div>
                            <span>{subStats.text}</span>
                          </div>
                        ) : (
                          <div 
                            onClick={() => onTaskClick(task)}
                            className="space-y-1.5 cursor-pointer"
                          >
                            <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono block">
                              {subStats.text}
                            </span>
                            {subStats.total > 0 && col.status === 'DOING' && (
                              <div className="w-full bg-zinc-100 dark:bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                                <div 
                                  style={{ width: `${subStats.ratio * 100}%` }}
                                  className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300"
                                />
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Footer: Assignee picture representation */}
                      <div className="mt-4 pt-3.5 border-t border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between gap-2.5">
                        <span className="text-[9px] text-zinc-400 dark:text-zinc-500 font-mono">
                          ID: {task.id.slice(5, 10).toUpperCase()}
                        </span>
                        {task.assignee ? (
                          <div 
                            onClick={() => onTaskClick(task)}
                            title={`${task.assignee.name} (${task.assignee.role})`}
                            className="flex items-center gap-1.5 bg-zinc-50 dark:bg-zinc-950/50 px-2 py-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800/80 cursor-pointer hover:border-indigo-500/20"
                          >
                            <img
                              src={task.assignee.avatarUrl}
                              referrerPolicy="no-referrer"
                              alt={task.assignee.name}
                              className="h-4 w-4 rounded-full border border-indigo-500/10 object-cover"
                            />
                            <span className="text-[8.5px] font-semibold text-zinc-500 dark:text-zinc-400 truncate font-sans max-w-[64px]">
                              {task.assignee.name.split(' ')[0]}
                            </span>
                          </div>
                        ) : (
                          <span 
                            onClick={() => onTaskClick(task)}
                            className="text-[9px] text-zinc-400 dark:text-zinc-500 font-sans cursor-pointer hover:underline"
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
      {/* Footer instruction on how to add task */}
      <div className="py-4 px-6 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex justify-between items-center text-xs text-zinc-500 dark:text-zinc-400 font-sans">
        <span>To add a new task to this board, click the "+ Add Task" button in the top right header.</span>
        <span>Drag and drop tasks between columns to update their status.</span>
      </div>
    </div>
  );
}
