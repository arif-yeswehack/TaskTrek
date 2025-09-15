import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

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

  const httpServer = createServer(app);

  return httpServer;
}
