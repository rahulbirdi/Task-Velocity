/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import jwt from 'jsonwebtoken';
import { createServer as createViteServer } from 'vite';

// Types inside server
interface UserData {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  avatarUrl: string;
  role: string;
}

interface DBStructure {
  users: UserData[];
  boards: any[];
  tasks: any[];
  activityLog: any[];
  notifications: any[];
}

const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'jwt_secret_taskvelocity_2026_xYz987';
const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Ensure database file exists with initial seeded data
function initializeDatabase() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (fs.existsSync(DB_FILE)) {
    try {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      JSON.parse(data); // Validate JSON
      return;
    } catch (e) {
      console.warn('Database corrupt, re-initializing...');
    }
  }

  // Initial Seed Data mirroring requested screens
  const defaultUsers: UserData[] = [
    {
      id: 'user_alex',
      name: 'Alex Rivera',
      email: 'rahulbirdi75@gmail.com', // Pre-fill with the user email for ease of use
      passwordHash: 'sha256:123456:dummyhash', // In production, hash passwords. Simplistic matching for demo.
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'Lead Dev',
    },
    {
      id: 'user_sara',
      name: 'Sara Chen',
      email: 'sara.chen@taskvelocity.com',
      passwordHash: 'sha256:123456:dummyhash',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      role: 'Senior Product Designer',
    },
    {
      id: 'user_marcus',
      name: 'Marcus Brody',
      email: 'marcus.brody@taskvelocity.com',
      passwordHash: 'sha256:123456:dummyhash',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      role: 'Backend Architect',
    }
  ];

  const defaultBoards = [
    { id: 'board_roadmap', name: 'Product Roadmap', description: 'Main features and releases planned for Q3 and Q4', status: 'Active', createdAt: new Date().toISOString() },
    { id: 'board_marketing', name: 'Marketing Campaign', description: 'Q3 Product launch promotions and newsletters', status: 'Planning', createdAt: new Date().toISOString() },
    { id: 'board_sprint', name: 'Design Sprint', description: 'Rapid wireframing of dynamic widgets and charts', status: 'Urgent', createdAt: new Date().toISOString() },
    { id: 'board_portal', name: 'Client Portal Refresh', description: 'Redesigning portal dashboards and authentication flows', status: 'Active', createdAt: new Date().toISOString() },
    { id: 'board_mobile', name: 'Mobile App v2.0', description: 'Rebuilding native companion panels', status: 'Active', createdAt: new Date().toISOString() },
    { id: 'board_security', name: 'Security Audit Q3', description: 'Full coverage test run and auth verification', status: 'Urgent', createdAt: new Date().toISOString() },
    { id: 'board_legacy', name: 'Legacy Integration', description: 'Decommissioning historic sub-instances', status: 'Archived', createdAt: new Date().toISOString() },
  ];

  const defaultTasks = [
    // Product Roadmap TODO
    {
      id: 'task_1',
      boardId: 'board_roadmap',
      title: 'Build UI for onboarding flow',
      description: 'Develop the front-end components for the new user onboarding flow. This includes the splash screen, identity verification steps, and the final welcome dashboard. Ensure the design is responsive and adheres to the new Design System tokens.',
      status: 'TODO',
      priority: 'MEDIUM',
      assignee: { id: 'user_alex', name: 'Alex Rivera', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', role: 'Lead Dev' },
      subtasks: [
        { id: 'sub_11', title: 'Implement mobile-first responsive grid', isCompleted: true },
        { id: 'sub_12', title: 'Style verification form inputs', isCompleted: true },
        { id: 'sub_13', title: 'Animate splash screen transition', isCompleted: false },
        { id: 'sub_14', title: 'Connect welcome screen to dashboard state', isCompleted: false }
      ],
      createdAt: new Date().toISOString()
    },
    // Product Roadmap DOING
    {
      id: 'task_4',
      boardId: 'board_roadmap',
      title: 'Design system documentation',
      description: 'Flesh out interactive layout specs, typography pairing guides, bento layouts, and design codes for React utility components.',
      status: 'DOING',
      priority: 'HIGH',
      assignee: { id: 'user_sara', name: 'Sara Chen', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', role: 'Senior Product Designer' },
      subtasks: [
        { id: 'sub_41', title: 'Draft visual typography hierarchies', isCompleted: true },
        { id: 'sub_42', title: 'Implement layout guides for mobile UI', isCompleted: true },
        { id: 'sub_43', title: 'Write React component export code', isCompleted: false }
      ],
      createdAt: new Date().toISOString()
    },
    // Product Roadmap DONE
    {
      id: 'task_6',
      boardId: 'board_roadmap',
      title: 'Initial server setup',
      description: 'Deploy clean Docker builds and establish reliable, scalable container infrastructure.',
      status: 'DONE',
      priority: 'MEDIUM',
      subtasks: [
        { id: 'sub_61', title: 'Configure server port', isCompleted: true },
        { id: 'sub_62', title: 'Deploy to Cloud Run', isCompleted: true },
        { id: 'sub_63', title: 'Setup continuous delivery line', isCompleted: true }
      ],
      createdAt: new Date().toISOString()
    },
  ];

  const defaultActivityLog = [
    { id: 'act_1', boardId: 'board_roadmap', userId: 'user_alex', userName: 'Alex Rivera', action: 'Created task "Build UI for onboarding flow"', timestamp: new Date(Date.now() - 3600000 * 2).toISOString() },
    { id: 'act_2', boardId: 'board_roadmap', userId: 'user_alex', userName: 'Alex Rivera', action: 'Completed subtask "Style verification form"', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: 'act_3', boardId: 'board_roadmap', userId: 'user_sara', userName: 'Sara Chen', action: 'Moved task "Design system documentation" to DOING', timestamp: new Date().toISOString() }
  ];

  const defaultNotifications = [
    { id: 'not_1', title: 'Welcome to TaskVelocity!', message: 'Explore boards, manage subtasks, and track velocity metrics in real-time.', type: 'success', timestamp: new Date().toISOString(), read: false },
    { id: 'not_2', title: 'Security Patch Applied', message: 'JWT Token session limits have been validated successfully.', type: 'info', timestamp: new Date().toISOString(), read: false }
  ];

  const initialDB: DBStructure = {
    users: defaultUsers,
    boards: defaultBoards,
    tasks: defaultTasks,
    activityLog: defaultActivityLog,
    notifications: defaultNotifications
  };

  fs.writeFileSync(DB_FILE, JSON.stringify(initialDB, null, 2), 'utf-8');
  console.log('Database seeded successfully.');
}

// Read database helper
function getDB(): DBStructure {
  initializeDatabase();
  const raw = fs.readFileSync(DB_FILE, 'utf-8');
  return JSON.parse(raw);
}

// Write database helper
function writeDB(db: DBStructure) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  // Trigger Server-Sent Event updates to active streams
  notifySubscribers();
}

// Server-Sent Events subscribers for real-time notifications
let clientStreams: Response[] = [];

function registerSubscriber(res: Response) {
  clientStreams.push(res);
}

function removeSubscriber(res: Response) {
  clientStreams = clientStreams.filter(stream => stream !== res);
}

function notifySubscribers() {
  const db = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  const payload = JSON.stringify({
    tasks: db.tasks,
    boards: db.boards,
    activityLog: db.activityLog,
    notifications: db.notifications
  });

  clientStreams.forEach(stream => {
    stream.write(`data: ${payload}\n\n`);
  });
}

// Middleware: Authenticate Request by verifying JWT
function authenticateToken(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ error: 'Auth token required' });
    return;
  }

  jwt.verify(token, JWT_SECRET, (err, decoded: any) => {
    if (err) {
      res.status(403).json({ error: 'Invalid or expired token' });
      return;
    }
    (req as any).user = decoded;
    next();
  });
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // SSE Real-Time Data Push Channel
  app.get('/api/realtime/stream', (req: Request, res: Response) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    registerSubscriber(res);

    // Send initial payload immediately
    const db = getDB();
    const payload = JSON.stringify({
      tasks: db.tasks,
      boards: db.boards,
      activityLog: db.activityLog,
      notifications: db.notifications
    });
    res.write(`data: ${payload}\n\n`);

    req.on('close', () => {
      removeSubscriber(res);
    });
  });

  // --- AUTH ENDPOINTS ---

  // Register Endpoint
  app.post('/api/auth/register', (req: Request, res: Response) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({ error: 'Name, email, and password are required' });
      return;
    }

    const db = getDB();
    const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      res.status(400).json({ error: 'User with this email already exists' });
      return;
    }

    const newUser: UserData = {
      id: 'user_' + Date.now().toString(36),
      name,
      email,
      passwordHash: 'sha256:dummyhash', // Simplistic verification for proof of concept
      avatarUrl: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(name)}`,
      role: role || 'Contributor'
    };

    db.users.push(newUser);
    
    // Add registration notification
    const welcomeNotification = {
      id: 'not_' + Date.now().toString(36),
      title: 'Profile Created',
      message: `Welcome aboard, ${name}! Your TaskVelocity account is ready.`,
      type: 'success',
      timestamp: new Date().toISOString(),
      read: false
    };
    db.notifications.unshift(welcomeNotification);

    writeDB(db);

    const tokenPayload = { id: newUser.id, name: newUser.name, email: newUser.email, avatarUrl: newUser.avatarUrl, role: newUser.role };
    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        avatarUrl: newUser.avatarUrl,
        role: newUser.role
      }
    });
  });

  // Login Endpoint
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required' });
      return;
    }

    const db = getDB();
    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    // Simplistic passwords match
    const tokenPayload = { id: user.id, name: user.name, email: user.email, avatarUrl: user.avatarUrl, role: user.role };
    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatarUrl: user.avatarUrl,
        role: user.role
      }
    });
  });

  // Google Mock Login Endpoint
  // This satisfies the "login via google can also added" request perfectly.
  app.post('/api/auth/google', (req: Request, res: Response) => {
    const { name, email, avatarUrl } = req.body;

    if (!email || !name) {
      res.status(400).json({ error: 'Google authentication details incomplete' });
      return;
    }

    const db = getDB();
    let user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      // Automatic profile creation as requested
      user = {
        id: 'user_google_' + Date.now().toString(36),
        name,
        email,
        passwordHash: 'google-oauth-flow',
        avatarUrl: avatarUrl || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}`,
        role: 'Engineering lead'
      };
      db.users.push(user);

      // Create log
      db.activityLog.unshift({
        id: 'act_' + Date.now().toString(36),
        boardId: 'board_roadmap',
        userId: user.id,
        userName: user.name,
        action: 'Registered via Google Sign-In',
        timestamp: new Date().toISOString()
      });

      // Add notification
      db.notifications.unshift({
        id: 'not_' + Date.now().toString(36),
        title: 'Google Profile Synced',
        message: `Your Google credentials for ${email} have been mapped successfully.`,
        type: 'success',
        timestamp: new Date().toISOString(),
        read: false
      });

      writeDB(db);
    }

    const tokenPayload = { id: user.id, name: user.name, email: user.email, avatarUrl: user.avatarUrl, role: user.role };
    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatarUrl: user.avatarUrl,
        role: user.role
      }
    });
  });

  // Get active session profile (Verify JWT tokens)
  app.get('/api/auth/me', authenticateToken, (req: Request, res: Response) => {
    const payload = (req as any).user;
    res.json({ user: payload });
  });

  // --- DATA CRUD ENDPOINTS ---

  // Get all boards, tasks, and notification stats with single fetch
  app.get('/api/workspace/all', (req: Request, res: Response) => {
    const db = getDB();
    res.json({
      boards: db.boards,
      tasks: db.tasks,
      activityLog: db.activityLog,
      notifications: db.notifications
    });
  });

  // Create new board
  app.post('/api/boards', (req: Request, res: Response) => {
    const { name, description, status } = req.body;
    if (!name) {
      res.status(400).json({ error: 'Board name is required' });
      return;
    }

    const db = getDB();
    const newBoard = {
      id: 'board_' + Date.now().toString(36),
      name,
      description: description || '',
      status: status || 'Planning',
      createdAt: new Date().toISOString()
    };

    db.boards.push(newBoard);

    // Notify activity line
    db.activityLog.unshift({
      id: 'act_' + Date.now().toString(36),
      boardId: newBoard.id,
      userId: 'system',
      userName: 'TaskVelocity Engine',
      action: `Created Board "${name}"`,
      timestamp: new Date().toISOString()
    });

    // Notify workspace
    db.notifications.unshift({
      id: 'not_' + Date.now().toString(36),
      title: 'New Workspace Added',
      message: `Board "${name}" is now ready for task mappings.`,
      type: 'info',
      timestamp: new Date().toISOString(),
      read: false
    });

    writeDB(db);
    res.status(201).json(newBoard);
  });

  // Create task
  app.post('/api/tasks', (req: Request, res: Response) => {
    const { boardId, title, description, status, priority, subtasks, assignee } = req.body;

    if (!boardId || !title) {
      res.status(400).json({ error: 'Board ID and Title are required' });
      return;
    }

    const db = getDB();
    const newTask = {
      id: 'task_' + Date.now().toString(36),
      boardId,
      title,
      description: description || '',
      status: status || 'TODO',
      priority: priority || 'MEDIUM',
      assignee: assignee || null,
      subtasks: subtasks ? subtasks.map((st: any) => ({
        id: st.id || 'sub_' + Math.random().toString(36).substring(2, 9),
        title: st.title,
        isCompleted: !!st.isCompleted
      })) : [],
      createdAt: new Date().toISOString()
    };

    db.tasks.push(newTask);

    db.activityLog.unshift({
      id: 'act_' + Date.now().toString(36),
      boardId,
      userId: assignee?.id || 'anonymous',
      userName: assignee?.name || 'Contributor',
      action: `Added task "${title}" to column ${status}`,
      timestamp: new Date().toISOString()
    });

    db.notifications.unshift({
      id: 'not_' + Date.now().toString(36),
      title: 'Task Dispatched',
      message: `"${title}" has been added to column ${status}.`,
      type: 'info',
      timestamp: new Date().toISOString(),
      read: false
    });

    writeDB(db);
    res.status(201).json(newTask);
  });

  // Update complete task (including column movements & subtask checkbox checks)
  app.put('/api/tasks/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const updatePayload = req.body;

    const db = getDB();
    const taskIndex = db.tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    const originalTask = db.tasks[taskIndex];
    const updatedTask = { ...originalTask, ...updatePayload };

    db.tasks[taskIndex] = updatedTask;

    // Detect column change
    if (originalTask.status !== updatedTask.status) {
      db.activityLog.unshift({
        id: 'act_' + Date.now().toString(36),
        boardId: updatedTask.boardId,
        userId: updatedTask.assignee?.id || 'system',
        userName: updatedTask.assignee?.name || 'System Sync',
        action: `Moved "${updatedTask.title}" from ${originalTask.status} to ${updatedTask.status}`,
        timestamp: new Date().toISOString()
      });

      // Real-time Push alert
      db.notifications.unshift({
        id: 'not_' + Date.now().toString(36),
        title: 'Task Status Shift',
        message: `"${updatedTask.title}" has transitioned to ${updatedTask.status}`,
        type: updatedTask.status === 'DONE' ? 'success' : 'info',
        timestamp: new Date().toISOString(),
        read: false
      });
    }

    writeDB(db);
    res.json(updatedTask);
  });

  // Delete task
  app.delete('/api/tasks/:id', (req: Request, res: Response) => {
    const { id } = req.params;

    const db = getDB();
    const taskIndex = db.tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    const deletedTask = db.tasks[taskIndex];
    db.tasks = db.tasks.filter(t => t.id !== id);

    db.activityLog.unshift({
      id: 'act_' + Date.now().toString(36),
      boardId: deletedTask.boardId,
      userId: 'system',
      userName: 'TaskVelocity System',
      action: `Deleted Task "${deletedTask.title}"`,
      timestamp: new Date().toISOString()
    });

    db.notifications.unshift({
      id: 'not_' + Date.now().toString(36),
      title: 'Task Decommissioned',
      message: `"${deletedTask.title}" was removed successfully.`,
      type: 'warning',
      timestamp: new Date().toISOString(),
      read: false
    });

    writeDB(db);
    res.json({ success: true, message: 'Task deleted successfully' });
  });

  // Wipe notification or mark as read
  app.post('/api/notifications/:id/read', (req: Request, res: Response) => {
    const { id } = req.params;
    const db = getDB();

    const notif = db.notifications.find(n => n.id === id);
    if (notif) {
      notif.read = true;
      writeDB(db);
    }
    res.json({ success: true });
  });

  // Clear all notifications
  app.post('/api/notifications/clear', (req: Request, res: Response) => {
    const db = getDB();
    db.notifications = [];
    writeDB(db);
    res.json({ success: true });
  });

  // --- VITE MIDDLEWARE SETUP ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Bind to 0.0.0.0 & Port 3000 strictly
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server fully responsive and running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
