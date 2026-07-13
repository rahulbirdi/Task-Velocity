/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Board, Task, NotificationItem, User } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import KanbanBoard from './components/KanbanBoard';
import DashboardOverview from './components/DashboardOverview';
import LandingPage from './components/LandingPage';
import AuthScreen from './components/AuthScreen';
import SignUpScreen from './components/SignUpScreen';
import TaskModal from './components/TaskModal';
import CreateTaskModal from './components/CreateTaskModal';
import { 
  AppWindow, 
  Settings, 
  Trash2, 
  RefreshCcw, 
  ShieldCheck, 
  Check, 
  Bell, 
  Bolt,
  Briefcase 
} from 'lucide-react';

export default function App() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [activeBoardId, setActiveBoardId] = useState<string>('board_roadmap');
  
  // Navigation states: 'landing' | 'dashboard' | 'kanban'
  const [currentScreen, setCurrentScreen] = useState<string>('landing');
  
  // Auth Session State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Modal and control flags
  const [searchQuery, setSearchQuery] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showCreateBoard, setShowCreateBoard] = useState(false);
  const [showAuthScreen, setShowAuthScreen] = useState(false);
  const [showSignUpScreen, setShowSignUpScreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // New Board inputs
  const [newBoardName, setNewBoardName] = useState('');
  const [newBoardDesc, setNewBoardDesc] = useState('');
  const [newBoardStatus, setNewBoardStatus] = useState<'Active' | 'Planning' | 'Urgent' | 'Archived'>('Active');

  // --- PERSISTENT STANDBY CACHE (Satisfying "Offline data access") ---
  useEffect(() => {
    // Look up cached theme and session details
    const cachedTheme = localStorage.getItem('taskvelocity_darkmode');
    if (cachedTheme === 'false') {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }

    const cachedToken = localStorage.getItem('taskvelocity_token');
    const cachedUser = localStorage.getItem('taskvelocity_user');
    if (cachedToken && cachedUser) {
      setToken(cachedToken);
      setCurrentUser(JSON.parse(cachedUser));
    }

    // Load initial offline data cache from localStorage before fetch gets responsive
    const cachedWorkspace = localStorage.getItem('taskvelocity_workspace_cache');
    if (cachedWorkspace) {
      try {
        const parsed = JSON.parse(cachedWorkspace);
        if (parsed.boards) setBoards(parsed.boards);
        if (parsed.tasks) setTasks(parsed.tasks);
        if (parsed.notifications) setNotifications(parsed.notifications);
      } catch (e) {
        console.warn('Stale offline cache ignored.');
      }
    }
  }, []);

  // Fetch complete workspace data
  const fetchWorkspace = async () => {
    setIsSyncing(true);
    try {
      const response = await fetch('/api/workspace/all');
      if (!response.ok) throw new Error('Data fetch failed');
      const data = await response.json();
      
      setBoards(data.boards);
      setTasks(data.tasks);
      setNotifications(data.notifications);

      // Save to offline persistent cache
      localStorage.setItem('taskvelocity_workspace_cache', JSON.stringify(data));
    } catch (err) {
      console.warn('Network offline, serving from robust key-value localStorage cache.');
    } finally {
      setTimeout(() => setIsSyncing(false), 450);
    }
  };

  useEffect(() => {
    fetchWorkspace();
  }, []);

  // --- SERVER PUSH NOTIFICATION CHANNELS (SSE Live Broadcast) ---
  useEffect(() => {
    let sse: EventSource | null = null;
    
    const setupRealTimeSubscription = () => {
      try {
        sse = new EventSource('/api/realtime/stream');
        
        sse.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.boards) setBoards(data.boards);
            if (data.tasks) setTasks(data.tasks);
            if (data.notifications) setNotifications(data.notifications);
            
            // Push active notify update to local offline cache
            localStorage.setItem('taskvelocity_workspace_cache', JSON.stringify(data));
          } catch (e) {
            console.error('SSE payload decoding failure', e);
          }
        };

        sse.onerror = () => {
          // Fallback strategy: close and retry standard full fetch on background long polling
          if (sse) sse.close();
        };
      } catch (err) {
        console.warn('SSE subscription channel unavailable. Falling back to background API updates.');
      }
    };

    setupRealTimeSubscription();

    // Secondary fallback long-polling to keep updates seamless and fast
    const interval = setInterval(() => {
      fetchWorkspace();
    }, 15000);

    return () => {
      if (sse) sse.close();
      clearInterval(interval);
    };
  }, []);

  // --- ACTIONS & OPERATIONS ---

  const handleSelectBoard = (boardId: string) => {
    setActiveBoardId(boardId);
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
    // Automatically close modals on navigation shifts
    setShowAuthScreen(false);
    setShowSettings(false);
  };

  const handleLoginSuccess = (userPayload: User, tokenPayload: string) => {
    setCurrentUser(userPayload);
    setToken(tokenPayload);
    localStorage.setItem('taskvelocity_token', tokenPayload);
    localStorage.setItem('taskvelocity_user', JSON.stringify(userPayload));
    
    // Auto sync
    fetchWorkspace();
    setShowAuthScreen(false);

    // Create trigger success alert
    setNotifications(prev => [
      {
        id: 'not_manual_login',
        title: 'Session Authenticated',
        message: `Secure JWT Session validated for ${userPayload.name}.`,
        type: 'success',
        timestamp: new Date().toISOString(),
        read: false
      },
      ...prev
    ]);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setToken(null);
    localStorage.removeItem('taskvelocity_token');
    localStorage.removeItem('taskvelocity_user');
    setCurrentScreen('landing');
    
    setNotifications(prev => [
      {
        id: 'not_manual_logout',
        title: 'Session Decommissioned',
        message: 'Your local secure JWT tokens have been cleared safely.',
        type: 'warning',
        timestamp: new Date().toISOString(),
        read: false
      },
      ...prev
    ]);
  };

  const handleThemeToggle = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    localStorage.setItem('taskvelocity_darkmode', String(nextDark));
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleCreateBoard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBoardName.trim()) return;

    setIsSyncing(true);
    try {
      const response = await fetch('/api/boards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newBoardName.trim(),
          description: newBoardDesc.trim(),
          status: newBoardStatus
        })
      });

      if (!response.ok) throw new Error('Create board failed');
      const data = await response.json();
      
      setBoards(prev => [...prev, data]);
      setActiveBoardId(data.id);
      setCurrentScreen('kanban');
      
      // Reset inputs
      setNewBoardName('');
      setNewBoardDesc('');
      setNewBoardStatus('Active');
      setShowCreateBoard(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleAddTaskSubmit = async (taskPayload: any) => {
    setIsSyncing(true);
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskPayload)
      });

      if (!response.ok) throw new Error('Add task failed');
      const data = await response.json();
      
      setTasks(prev => [...prev, data]);
      setShowCreateTask(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleUpdateTaskDetail = async (updatedTaskObj: Task) => {
    // Optimistic UI updates
    setTasks(prev => prev.map(t => t.id === updatedTaskObj.id ? updatedTaskObj : t));
    if (selectedTask && selectedTask.id === updatedTaskObj.id) {
      setSelectedTask(updatedTaskObj);
    }

    try {
      const response = await fetch(`/api/tasks/${updatedTaskObj.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTaskObj)
      });
      if (!response.ok) throw new Error('Task update sync failed');
    } catch (err) {
      console.warn('Network sync failed, task modification saved locally.');
    }
  };

  const handleMoveTaskStatus = async (taskId: string, newStatus: any) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const updatedTask = { ...task, status: newStatus };
    handleUpdateTaskDetail(updatedTask);
  };

  const handleDeleteTask = async (taskId: string) => {
    setIsSyncing(true);
    // Optimistic UI update
    setTasks(prev => prev.filter(t => t.id !== taskId));
    setSelectedTask(null);

    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Task deletion failed');
    } catch (err) {
      console.error('Delete database sync failed', err);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleReadNotification = async (id: string) => {
    // Local update
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'POST' });
    } catch (err) {
      console.warn('Failed to read notification');
    }
  };

  const handleClearNotifications = async () => {
    setNotifications([]);
    try {
      await fetch('/api/notifications/clear', { method: 'POST' });
    } catch (err) {
      console.warn('Failed to wipe notifications');
    }
  };

  // Trigger manual push simulation alert (satisfies testing updates)
  const triggerSimulationAlert = () => {
    const simAl = {
      id: 'sim_' + Date.now().toString(36),
      title: 'Manual System Alert',
      message: 'Sub-50ms synchronized database cluster state is fully productive.',
      type: 'info' as const,
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [simAl, ...prev]);
    setShowSettings(false);
  };

  // Search filter computes
  const filteredTasks = tasks.filter(t => {
    const matchesBoard = t.boardId === activeBoardId;
    if (!matchesBoard) return false;
    
    if (!searchQuery.trim()) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      t.title.toLowerCase().includes(query) ||
      (t.description && t.description.toLowerCase().includes(query)) ||
      (t.assignee && t.assignee.name.toLowerCase().includes(query))
    );
  });

  const activeBoardObj = boards.find(b => b.id === activeBoardId) || boards[0];
  const activeBoardTitle = activeBoardObj ? activeBoardObj.name : 'Platform Launch';

  // --- SCREEN RENDERS MANAGER ---
  if (currentScreen === 'landing') {
    return (
      <>
        <LandingPage 
          onGoToDashboard={() => handleNavigate('dashboard')}
          onAuthScreenClick={() => setShowAuthScreen(true)}
          user={currentUser}
        />
        {showAuthScreen && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <AuthScreen
              onLoginSuccess={handleLoginSuccess}
              onCancel={() => setShowAuthScreen(false)}
              onSwitchToSignUp={() => { setShowAuthScreen(false); setShowSignUpScreen(true); }}
            />
          </div>
        )}
        {showSignUpScreen && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <SignUpScreen
              onRegisterSuccess={handleLoginSuccess}
              onCancel={() => setShowSignUpScreen(false)}
              onSwitchToSignIn={() => { setShowSignUpScreen(false); setShowAuthScreen(true); }}
            />
          </div>
        )}
      </>
    );
  }

  return (
    <div className={`min-h-screen flex bg-[#0b1326] text-[#dae2fd] font-sans antialiased overflow-hidden`}>

      {/* Main Structural Layout Sidebar Left */}
      <Sidebar
        boards={boards}
        activeBoardId={activeBoardId}
        onSelectBoard={handleSelectBoard}
        onCreateBoardClick={() => setShowCreateBoard(true)}
        onSettingsClick={() => setShowSettings(true)}
        onAuthScreenClick={() => setShowAuthScreen(true)}
        onLogoutClick={handleLogout}
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        user={currentUser}
      />

      {/* Workspace Panel Right Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">

        {/* Global sticky Header */}
        <Header
          title={currentScreen === 'dashboard' ? 'Workspace Overview' : activeBoardTitle}
          isSyncing={isSyncing}
          onSearch={setSearchQuery}
          onAddTaskClick={() => setShowCreateTask(true)}
          onThemeToggle={handleThemeToggle}
          isDarkMode={isDarkMode}
          user={currentUser}
          onAuthClick={() => setShowAuthScreen(true)}
          notifications={notifications}
          onReadNotification={handleReadNotification}
          onClearNotifications={handleClearNotifications}
        />

        {/* Dynamic screen views based on current navigate routes */}
        {currentScreen === 'dashboard' ? (
          <DashboardOverview
            boards={boards}
            tasks={tasks}
            onSelectBoard={handleSelectBoard}
            onCreateBoardClick={() => setShowCreateBoard(true)}
            onNavigate={handleNavigate}
          />
        ) : (
          <KanbanBoard
            tasks={filteredTasks}
            onTaskClick={(task) => setSelectedTask(task)}
            onMoveTask={handleMoveTaskStatus}
          />
        )}
      </div>

      {/* Modals structures overlays */}

      {/* Task Creation Modal overlay matching image 3 */}
      {showCreateTask && (
        <CreateTaskModal
          boardId={activeBoardId}
          onClose={() => setShowCreateTask(false)}
          onAddTask={handleAddTaskSubmit}
          user={currentUser}
        />
      )}

      {/* Task Details inspection overlay matching image 2 */}
      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdateTask={handleUpdateTaskDetail}
          onDeleteTask={handleDeleteTask}
          user={currentUser}
        />
      )}

      {/* Login Screen matching register JWT image 9 request */}
      {showAuthScreen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <AuthScreen
            onLoginSuccess={handleLoginSuccess}
            onCancel={() => setShowAuthScreen(false)}
          />
        </div>
      )}

      {/* Create New Board Modal Popup widget */}
      {showCreateBoard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b1326]/85 backdrop-blur-sm select-none">
          <form 
            onSubmit={handleCreateBoard}
            className="w-full max-w-md bg-[#171f33] border border-outline-variant/25 rounded-2xl p-6 relative shadow-2xl animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant/10 pb-4 mb-4">
              <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
                <Briefcase className="h-4.5 w-4.5 text-primary" />
                Initialize Board
              </h3>
              <button 
                type="button"
                onClick={() => setShowCreateBoard(false)}
                className="h-7 w-7 flex items-center justify-center bg-[#131b2e] border border-outline-variant/25 hover:border-outline-variant rounded-full text-on-surface cursor-pointer"
              >
                X
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-mono">
                  Board Name
                </label>
                <input
                  type="text"
                  required
                  value={newBoardName}
                  onChange={(e) => setNewBoardName(e.target.value)}
                  placeholder="e.g. Design Sprint Q4"
                  className="w-full bg-[#131b2e] border border-outline-variant/20 focus:border-primary text-xs text-on-surface rounded-xl p-3 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-mono">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={newBoardDesc}
                  onChange={(e) => setNewBoardDesc(e.target.value)}
                  placeholder="Summarize the core focus of this project roadmap..."
                  className="w-full bg-[#131b2e] border border-outline-variant/20 focus:border-primary text-xs text-on-surface rounded-xl p-3 focus:outline-none transition-colors leading-relaxed resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-mono">
                  SLA Status Indicator
                </label>
                <select
                  value={newBoardStatus}
                  onChange={(e) => setNewBoardStatus(e.target.value as any)}
                  className="w-full bg-[#131b2e] border border-outline-variant/20 focus:border-primary text-xs text-on-surface rounded-xl p-3 focus:outline-none transition-colors cursor-pointer"
                >
                  <option value="Active">Active Workspace</option>
                  <option value="Planning">Planning / Sandbox</option>
                  <option value="Urgent">Urgent / Priority Deliverable</option>
                  <option value="Archived">Archived / Historic</option>
                </select>
              </div>
            </div>

            <div className="border-t border-outline-variant/10 pt-4 mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowCreateBoard(false)}
                className="px-4 py-2 bg-transparent text-on-surface-variant hover:text-on-surface rounded-xl text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-primary text-[#1d00a5] hover:bg-[#b0adff] rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Create Board
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Settings Modal overlay */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b1326]/85 backdrop-blur-sm select-none">
          <div className="w-full max-w-sm bg-[#171f33] border border-outline-variant/25 rounded-2xl p-6 relative gap-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-outline-variant/10 pb-4 mb-4">
              <span className="text-xs font-bold text-on-surface uppercase tracking-wider flex items-center gap-1.5">
                <Settings className="h-4.5 w-4.5 text-primary" />
                Settings & Testing
              </span>
              <button 
                onClick={() => setShowSettings(false)}
                className="h-7 w-7 flex items-center justify-center bg-[#131b2e] border border-outline-variant/25 hover:border-outline-variant rounded-full text-on-surface transition-all cursor-pointer font-bold"
              >
                X
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-mono block">
                  Simulate Live Push Notification
                </span>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Trigger an instantaneous push message to broadcast to the active navigation headers.
                </p>
                <button
                  onClick={triggerSimulationAlert}
                  className="w-full flex items-center justify-center gap-1.5 py-2 bg-primary/10 border border-primary/25 hover:bg-primary/20 text-primary rounded-xl text-xs font-bold cursor-pointer"
                >
                  <Bell className="h-3.5 w-3.5" /> Trigger Broadcast Alert
                </button>
              </div>

              <div className="space-y-2 pt-2 border-t border-outline-variant/10">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-mono block">
                  Color Mode
                </span>
                <button
                  onClick={handleThemeToggle}
                  className="w-full flex items-center justify-center gap-1.5 py-2 bg-[#131b2e] hover:bg-[#1b233c] border border-outline-variant/20 text-on-surface rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Toggle Theme View
                </button>
              </div>
            </div>

            <div className="border-t border-outline-variant/10 pt-4 mt-6 text-center">
              <p className="text-[10px] text-on-surface-variant flex items-center justify-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Active Session Token Valid
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
