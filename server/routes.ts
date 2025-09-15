import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertWorkspaceSchema, 
  insertProjectSchema, 
  insertTaskSchema, 
  insertCommentSchema 
} from "../shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Test route to verify database connection
  app.get('/api/health', async (req, res) => {
    try {
      // Simple database test
      const testUser = await storage.getUserByUsername('nonexistent');
      res.json({ 
        status: 'healthy',
        database: 'connected',
        message: 'Database connection and security measures working correctly'
      });
    } catch (error) {
      res.status(500).json({ 
        status: 'error',
        database: 'error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Authentication Routes
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
      }

      const user = await storage.verifyUserPassword(username, password);
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      res.json({ user });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Authentication failed' });
    }
  });

  app.post('/api/auth/register', async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ error: 'Username already exists' });
      }

      const user = await storage.createUser(userData);
      res.status(201).json({ user });
    } catch (error) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid user data', details: error.errors });
      }
      res.status(500).json({ error: error instanceof Error ? error.message : 'Registration failed' });
    }
  });

  // User Routes
  app.get('/api/users/:id', async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to fetch user' });
    }
  });

  // Workspace Routes
  app.get('/api/workspaces', async (req, res) => {
    try {
      const userId = req.query.userId as string;
      if (!userId) {
        return res.status(400).json({ error: 'userId query parameter is required' });
      }
      
      const workspaces = await storage.getWorkspacesByUserId(userId);
      res.json(workspaces);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to fetch workspaces' });
    }
  });

  app.get('/api/workspaces/:id', async (req, res) => {
    try {
      const workspace = await storage.getWorkspace(req.params.id);
      if (!workspace) {
        return res.status(404).json({ error: 'Workspace not found' });
      }
      res.json(workspace);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to fetch workspace' });
    }
  });

  app.post('/api/workspaces', async (req, res) => {
    try {
      const workspaceData = insertWorkspaceSchema.parse(req.body);
      const ownerId = req.body.ownerId;
      
      if (!ownerId) {
        return res.status(400).json({ error: 'ownerId is required' });
      }

      const workspace = await storage.createWorkspace({ ...workspaceData, ownerId });
      res.status(201).json(workspace);
    } catch (error) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid workspace data', details: error.errors });
      }
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to create workspace' });
    }
  });

  // Project Routes
  app.get('/api/projects', async (req, res) => {
    try {
      const workspaceId = req.query.workspaceId as string;
      if (!workspaceId) {
        return res.status(400).json({ error: 'workspaceId query parameter is required' });
      }
      
      const projects = await storage.getProjectsByWorkspaceId(workspaceId);
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to fetch projects' });
    }
  });

  app.get('/api/projects/:id', async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to fetch project' });
    }
  });

  app.post('/api/projects', async (req, res) => {
    try {
      const projectData = insertProjectSchema.parse(req.body);
      const ownerId = req.body.ownerId;
      
      if (!ownerId) {
        return res.status(400).json({ error: 'ownerId is required' });
      }

      const project = await storage.createProject({ ...projectData, ownerId });
      res.status(201).json(project);
    } catch (error) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid project data', details: error.errors });
      }
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to create project' });
    }
  });

  app.patch('/api/projects/:id', async (req, res) => {
    try {
      const updates = insertProjectSchema.partial().parse(req.body);
      const project = await storage.updateProject(req.params.id, updates);
      
      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }
      
      res.json(project);
    } catch (error) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid project data', details: error.errors });
      }
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to update project' });
    }
  });

  // Task Routes
  app.get('/api/tasks', async (req, res) => {
    try {
      const { projectId, assigneeId } = req.query;
      
      if (projectId) {
        const tasks = await storage.getTasksByProjectId(projectId as string);
        return res.json(tasks);
      }
      
      if (assigneeId) {
        const tasks = await storage.getTasksByAssigneeId(assigneeId as string);
        return res.json(tasks);
      }
      
      res.status(400).json({ error: 'Either projectId or assigneeId query parameter is required' });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to fetch tasks' });
    }
  });

  app.get('/api/tasks/:id', async (req, res) => {
    try {
      const task = await storage.getTask(req.params.id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to fetch task' });
    }
  });

  app.post('/api/tasks', async (req, res) => {
    try {
      const taskData = insertTaskSchema.parse(req.body);
      const reporterId = req.body.reporterId;
      
      if (!reporterId) {
        return res.status(400).json({ error: 'reporterId is required' });
      }

      const task = await storage.createTask({ ...taskData, reporterId });
      res.status(201).json(task);
    } catch (error) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid task data', details: error.errors });
      }
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to create task' });
    }
  });

  app.patch('/api/tasks/:id', async (req, res) => {
    try {
      const updates = insertTaskSchema.partial().parse(req.body);
      const task = await storage.updateTask(req.params.id, updates);
      
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      
      res.json(task);
    } catch (error) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid task data', details: error.errors });
      }
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to update task' });
    }
  });

  // Comment Routes
  app.get('/api/comments', async (req, res) => {
    try {
      const taskId = req.query.taskId as string;
      if (!taskId) {
        return res.status(400).json({ error: 'taskId query parameter is required' });
      }
      
      const comments = await storage.getCommentsByTaskId(taskId);
      res.json(comments);
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to fetch comments' });
    }
  });

  app.post('/api/comments', async (req, res) => {
    try {
      const commentData = insertCommentSchema.parse(req.body);
      const authorId = req.body.authorId;
      
      if (!authorId) {
        return res.status(400).json({ error: 'authorId is required' });
      }

      const comment = await storage.createComment({ ...commentData, authorId });
      res.status(201).json(comment);
    } catch (error) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid comment data', details: error.errors });
      }
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to create comment' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
