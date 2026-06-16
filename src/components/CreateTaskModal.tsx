/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TaskStatus, TaskPriority, User } from '../types';
import { X, Plus, Trash2, FilePlus2 } from 'lucide-react';

interface CreateTaskModalProps {
  boardId: string;
  onClose: () => void;
  onAddTask: (taskPayload: any) => void;
  user: User | null;
}

export default function CreateTaskModal({ boardId, onClose, onAddTask, user }: CreateTaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('TODO');
  const [priority, setPriority] = useState<TaskPriority>('MEDIUM');
  const [subtaskInputs, setSubtaskInputs] = useState<string[]>(['', '']); // Default 2 fields as shown in screenshot

  const handleAddSubtaskField = () => {
    setSubtaskInputs([...subtaskInputs, '']);
  };

  const handleSubtaskChange = (idx: number, val: string) => {
    const updated = [...subtaskInputs];
    updated[idx] = val;
    setSubtaskInputs(updated);
  };

  const handleRemoveSubtaskField = (idx: number) => {
    const updated = subtaskInputs.filter((_, i) => i !== idx);
    setSubtaskInputs(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Filter out empty subtasks
    const subtasks = subtaskInputs
      .filter(st => st.trim() !== '')
      .map(st => ({
        title: st.trim(),
        isCompleted: false
      }));

    // Assign automatically to current user
    const defaultAssignee = user || null;

    onAddTask({
      boardId,
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      subtasks,
      assignee: defaultAssignee
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-sm select-none">
      <form 
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 relative gap-4 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header matching image 3 */}
        <div className="flex items-start justify-between border-b border-zinc-100 dark:border-zinc-800/80 pb-4 mb-4">
          <div>
            <h3 className="text-sm font-bold text-zinc-850 dark:text-zinc-100 flex items-center gap-2">
              <FilePlus2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Create New Task
            </h3>
            <p className="text-[10px] text-zinc-500 dark:text-zinc-450 font-sans mt-0.5">
              Add a new item to your project workspace
            </p>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="h-7 w-7 flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 rounded-full text-zinc-500 dark:text-zinc-400 transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Inputs list */}
        <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
          {/* Task Title */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-mono block">
              Task Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Redesign landing page"
              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-550 text-xs text-zinc-800 dark:text-zinc-100 rounded-xl p-3 focus:outline-none transition-colors font-sans"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-mono block">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the task goals and constraints..."
              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-550 text-xs text-zinc-800 dark:text-zinc-100 rounded-xl p-3 focus:outline-none transition-colors font-sans leading-relaxed resize-none"
            />
          </div>

          {/* Status & Priority */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-mono block">
                Status
              </span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-550 text-xs text-zinc-800 dark:text-zinc-100 rounded-xl p-3 focus:outline-none transition-colors cursor-pointer"
              >
                <option value="TODO">To Do</option>
                <option value="DOING">In Progress</option>
                <option value="DONE">Completed</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-mono block">
                Priority
              </span>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-550 text-xs text-zinc-800 dark:text-zinc-100 rounded-xl p-3 focus:outline-none transition-colors cursor-pointer"
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>
          </div>

          {/* Subtask fields exactly matching Image 3 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-mono block">
                Subtasks
              </span>
              <button
                type="button"
                onClick={handleAddSubtaskField}
                className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Plus className="h-3 w-3" /> Add Subtask
              </button>
            </div>

            <div className="space-y-2">
              {subtaskInputs.map((val, idx) => (
                <div key={idx} className="flex items-center gap-2">
                   <input
                    type="text"
                    value={val}
                    onChange={(e) => handleSubtaskChange(idx, e.target.value)}
                    placeholder="Task item name..."
                    className="flex-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-550 text-xs text-zinc-800 dark:text-zinc-100 rounded-xl p-2.5 focus:outline-none transition-colors font-sans"
                  />
                  {subtaskInputs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSubtaskField(idx)}
                      className="text-zinc-400 dark:text-zinc-650 hover:text-rose-500 transition-colors p-2 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer buttons exactly matching Image 3 */}
        <div className="border-t border-zinc-100 dark:border-zinc-805 pt-4 mt-6 flex justify-end gap-3.5">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-850 dark:hover:text-zinc-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/10 transition-all cursor-pointer"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
}
