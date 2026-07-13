/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Task, TaskStatus, TaskPriority, User } from '../types';
import { 
  X, 
  Trash2, 
  CheckSquare, 
  Check,
  Clock,
  Tag,
  User as UserIcon,
  Sparkles
} from 'lucide-react';

interface TaskModalProps {
  task: Task;
  onClose: () => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  user: User | null;
}

export default function TaskModal({ task, onClose, onUpdateTask, onDeleteTask, user }: TaskModalProps) {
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

  const totalSubs = task.subtasks ? task.subtasks.length : 0;
  const completedSubs = task.subtasks ? task.subtasks.filter(s => s.isCompleted).length : 0;
  const percentage = totalSubs > 0 ? Math.round((completedSubs / totalSubs) * 100) : 0;

  // Priority styles
  let priorityBadge = 'bg-zinc-800/50 text-zinc-400 border-zinc-700/50';
  if (task.priority === 'HIGH') priorityBadge = 'bg-rose-500/10 text-rose-400 border-rose-500/15';
  else if (task.priority === 'MEDIUM') priorityBadge = 'bg-indigo-500/10 text-indigo-400 border-indigo-500/15';
  else if (task.priority === 'LOW') priorityBadge = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md backdrop-enter" onClick={onClose}>
      <div 
        className="w-full max-w-xl bg-[#0e0e1a] border border-white/[0.06] rounded-2xl p-0 relative overflow-hidden shadow-2xl shadow-black/50 modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-20 bg-indigo-500/[0.06] blur-[60px] rounded-full pointer-events-none" />

        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/[0.05] p-6 pb-5 relative">
          <div className="flex items-start gap-3">
            <div className="h-9 w-9 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 rounded-xl flex items-center justify-center border border-indigo-500/15 shrink-0 mt-0.5">
              <CheckSquare className="h-4 w-4 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-100 leading-relaxed">{task.title}</h3>
              <div className="flex items-center gap-2 mt-1.5">
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[9px] font-bold uppercase tracking-wider ${priorityBadge}`}>
                  {task.priority}
                </span>
                <span className="text-[10px] text-zinc-600 font-mono">#{task.id.slice(5, 10).toUpperCase()}</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.06] rounded-xl text-zinc-500 hover:text-zinc-200 transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-5 max-h-[55vh] overflow-y-auto p-6">
          {/* Description */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <Tag className="h-3 w-3" />
              Description
            </label>
            <div className="text-[13px] text-zinc-300 leading-relaxed font-sans bg-white/[0.02] p-4 rounded-xl border border-white/[0.04]">
              {task.description || 'No description provided.'}
            </div>
          </div>

          {/* Status and Assignee */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <Clock className="h-3 w-3" />
                Status
              </label>
              <select
                value={task.status}
                onChange={handleStatusChange}
                className="w-full bg-white/[0.03] border border-white/[0.06] focus:border-indigo-500/40 text-sm text-zinc-200 rounded-xl p-3 focus:outline-none transition-all cursor-pointer input-premium appearance-none"
              >
                <option value="TODO">To Do</option>
                <option value="DOING">In Progress</option>
                <option value="DONE">Completed</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <UserIcon className="h-3 w-3" />
                Assignee
              </label>
              <div className="relative">
                <select
                  value={task.assignee ? task.assignee.id : ''}
                  onChange={handleAssigneeChange}
                  className="w-full bg-white/[0.03] border border-white/[0.06] focus:border-indigo-500/40 text-sm text-zinc-200 rounded-xl p-3 pl-10 focus:outline-none transition-all appearance-none cursor-pointer input-premium"
                >
                  <option value="">Unassigned</option>
                  {candidateAssignees.map(u => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
                {task.assignee ? (
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <img 
                       src={task.assignee.avatarUrl} 
                       referrerPolicy="no-referrer"
                       alt="" 
                       className="h-5 w-5 rounded-md object-cover border border-indigo-500/20"
                    />
                  </div>
                ) : (
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <div className="h-5 w-5 rounded-md bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                      <UserIcon className="h-3 w-3 text-zinc-600" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Subtasks */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <Sparkles className="h-3 w-3" />
                Subtasks ({completedSubs} of {totalSubs})
              </label>
              <span className={`text-[11px] font-bold font-mono ${
                percentage === 100 ? 'text-emerald-400' : percentage > 50 ? 'text-indigo-400' : 'text-zinc-500'
              }`}>
                {percentage}%
              </span>
            </div>

            {totalSubs > 0 && (
              <div className="w-full bg-white/[0.04] h-2 rounded-full overflow-hidden">
                <div 
                  style={{ width: `${percentage}%` }}
                  className={`h-full rounded-full transition-all duration-500 progress-bar-animated ${
                    percentage === 100 
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400' 
                      : 'bg-gradient-to-r from-indigo-500 to-violet-500'
                  }`}
                />
              </div>
            )}

            <div className="space-y-2">
              {totalSubs === 0 ? (
                <div className="text-center py-6 bg-white/[0.01] rounded-xl border border-dashed border-white/[0.05]">
                  <CheckSquare className="h-6 w-6 text-zinc-800 mx-auto mb-2" />
                  <p className="text-[11px] text-zinc-700">No subtasks yet</p>
                </div>
              ) : (
                task.subtasks.map((st) => (
                  <label
                    key={st.id}
                    className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl cursor-pointer transition-all select-none text-left group border ${
                      st.isCompleted 
                        ? 'bg-emerald-500/[0.03] border-emerald-500/10 hover:bg-emerald-500/[0.06]' 
                        : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08]'
                    }`}
                  >
                    <div className={`h-5 w-5 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                      st.isCompleted 
                        ? 'bg-gradient-to-br from-emerald-500 to-teal-500 border-emerald-500/30 shadow-sm shadow-emerald-500/20' 
                        : 'bg-white/[0.03] border-white/[0.08] group-hover:border-indigo-500/30'
                    }`}>
                      {st.isCompleted && <Check className="h-3 w-3 text-white" />}
                    </div>
                    <input
                      type="checkbox"
                      checked={st.isCompleted}
                      onChange={() => handleToggleSubtask(st.id)}
                      className="hidden"
                    />
                    <span className={`text-[13px] font-sans transition-colors ${
                      st.isCompleted 
                        ? 'text-zinc-600 line-through' 
                        : 'text-zinc-300 group-hover:text-zinc-100'
                    }`}>
                      {st.title}
                    </span>
                  </label>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/[0.05] p-6 pt-5 flex justify-between items-center gap-4">
          <button
            onClick={() => onDeleteTask(task.id)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-500/[0.06] hover:bg-rose-500/[0.12] text-rose-400 border border-rose-500/10 hover:border-rose-500/20 rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-lg shadow-indigo-600/15 btn-glow"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
