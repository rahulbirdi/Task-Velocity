/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Task, TaskStatus, TaskPriority, User } from '../types';
import { 
  X, 
  Trash2, 
  Edit3, 
  CheckSquare, 
  Users, 
  MessageSquare,
  Sparkles,
  Award
} from 'lucide-react';

interface TaskModalProps {
  task: Task;
  onClose: () => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  user: User | null;
}

export default function TaskModal({ task, onClose, onUpdateTask, onDeleteTask, user }: TaskModalProps) {
  // Only allow assignment to the current logged-in user
  const candidateAssignees: User[] = user ? [user] : [];

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as TaskStatus;
    onUpdateTask({ ...task, status: newStatus });
  };

  const handleAssigneeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const selectedObj = candidateAssignees.find(u => u.id === selectedId) || undefined;
    onUpdateTask({ ...task, assignee: selectedObj });
  };

  const handleToggleSubtask = (subId: string) => {
    const updatedSubtasks = task.subtasks.map(st => {
      if (st.id === subId) {
        return { ...st, isCompleted: !st.isCompleted };
      }
      return st;
    });
    onUpdateTask({ ...task, subtasks: updatedSubtasks });
  };

  // Calculate percentage
  const totalSubs = task.subtasks ? task.subtasks.length : 0;
  const completedSubs = task.subtasks ? task.subtasks.filter(s => s.isCompleted).length : 0;
  const percentage = totalSubs > 0 ? Math.round((completedSubs / totalSubs) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-sm">
      <div 
        className="w-full max-w-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 relative gap-4 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header matching image 2 */}
        <div className="flex items-start justify-between border-b border-zinc-100 dark:border-zinc-800/85 pb-4 mb-4">
          <h3 className="text-sm font-bold text-zinc-850 dark:text-zinc-100 flex items-center gap-2">
            <CheckSquare className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            {task.title}
          </h3>
          <button 
            onClick={onClose}
            className="h-7 w-7 flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 rounded-full text-zinc-500 dark:text-zinc-400 transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Middle contents */}
        <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-1">
          {/* Description */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-405 uppercase tracking-widest font-mono block">
              Description
            </span>
            <p className="text-xs text-zinc-800 dark:text-zinc-100 leading-relaxed font-sans bg-zinc-50 dark:bg-zinc-955 p-3 rounded-xl border border-zinc-150 dark:border-zinc-850">
              {task.description || 'No further specifications provided.'}
            </p>
          </div>

          {/* Status and Assignee side by side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-405 uppercase tracking-widest font-mono block">
                Status
              </span>
              <select
                value={task.status}
                onChange={handleStatusChange}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-550 text-xs text-zinc-800 dark:text-zinc-100 rounded-xl p-3 focus:outline-none transition-colors"
              >
                <option value="TODO">To Do</option>
                <option value="DOING">In Progress</option>
                <option value="DONE">Completed</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-405 uppercase tracking-widest font-mono block">
                Assignee
              </span>
              <div className="relative">
                <select
                  value={task.assignee ? task.assignee.id : ''}
                  onChange={handleAssigneeChange}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-550 text-xs text-zinc-800 dark:text-zinc-100 rounded-xl p-3 pl-10 focus:outline-none transition-colors appearance-none"
                >
                  <option value="">Unassigned</option>
                  {candidateAssignees.map(u => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
                {task.assignee && (
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <img 
                       src={task.assignee.avatarUrl} 
                       referrerPolicy="no-referrer"
                       alt="" 
                       className="h-5 w-5 rounded-full object-cover border border-indigo-550/20"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Subtasks listing exactly matching Image 2 */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest font-mono text-zinc-500 dark:text-zinc-405">
              <span>Subtasks ({completedSubs} of {totalSubs})</span>
              <span className="text-indigo-650 dark:text-indigo-400 font-mono">{percentage}%</span>
            </div>

            {totalSubs > 0 && (
              <div className="w-full bg-zinc-100 dark:bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                <div 
                  style={{ width: `${percentage}%` }}
                  className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300"
                />
              </div>
            )}

            <div className="space-y-2">
              {totalSubs === 0 ? (
                <p className="text-[10px] text-zinc-400 dark:text-zinc-505 italic">No checklist items formulated.</p>
              ) : (
                task.subtasks.map((st) => (
                  <label
                    key={st.id}
                    className="flex items-center gap-3 bg-zinc-50/60 dark:bg-zinc-950/20 border border-zinc-150 dark:border-zinc-850 hover:border-zinc-300 dark:hover:border-zinc-700 px-4.5 py-3 rounded-xl cursor-pointer transition-colors select-none text-left"
                  >
                    <input
                      type="checkbox"
                      checked={st.isCompleted}
                      onChange={() => handleToggleSubtask(st.id)}
                      className="rounded border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-indigo-600 focus:ring-0 cursor-pointer h-4 w-4"
                    />
                    <span className={`text-xs font-sans ${st.isCompleted ? 'text-zinc-400 dark:text-zinc-500 line-through' : 'text-zinc-800 dark:text-zinc-200'}`}>
                      {st.title}
                    </span>
                  </label>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer actions matching Image 2 */}
        <div className="border-t border-zinc-100 dark:border-zinc-805 pt-4 mt-6 flex justify-between gap-4">
          <button
            onClick={() => onDeleteTask(task.id)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete Task
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            Save & Sync Close
          </button>
        </div>
      </div>
    </div>
  );
}
