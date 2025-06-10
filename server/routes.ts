import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function registerRoutes(app: Express): Promise<Server> {
  // SEO Files
  app.get("/sitemap.xml", (req, res) => {
    const sitemapPath = path.join(__dirname, "../sitemap.xml");
    if (fs.existsSync(sitemapPath)) {
      res.set("Content-Type", "application/xml");
      res.sendFile(sitemapPath);
    } else {
      res.status(404).send("Sitemap not found");
    }
  });

  app.get("/robots.txt", (req, res) => {
    const robotsPath = path.join(__dirname, "../robots.txt");
    if (fs.existsSync(robotsPath)) {
      res.set("Content-Type", "text/plain");
      res.sendFile(robotsPath);
    } else {
      res.status(404).send("Robots.txt not found");
    }
  });

  // API Routes
  app.post("/api/tools/submit", (req, res) => {
    // Handle tool submissions (comments would be stored here)
    res.json({ message: "Tool submission received", success: true });
  });

  app.post("/api/tools/:id/comments", (req, res) => {
    // Handle comment submissions
    res.json({ message: "Comment submitted", success: true });
  });

  const httpServer = createServer(app);

  return httpServer;
}
