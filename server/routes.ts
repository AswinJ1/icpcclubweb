import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Codeforces ranklist routes
  app.get("/api/codeforces/ranklist", async (req, res) => {
    try {
      const users = await storage.getAllCodeforcesUsers();
      res.json(users);
    } catch (error) {
      console.error("Error fetching codeforces ranklist:", error);
      res.status(500).json({ message: "Failed to fetch ranklist" });
    }
  });

  // Training videos routes
  app.get("/api/training/videos", async (req, res) => {
    try {
      const { category } = req.query;
      let videos;
      if (category && typeof category === 'string') {
        videos = await storage.getTrainingVideosByCategory(category);
      } else {
        videos = await storage.getAllTrainingVideos();
      }
      res.json(videos);
    } catch (error) {
      console.error("Error fetching training videos:", error);
      res.status(500).json({ message: "Failed to fetch training videos" });
    }
  });

  // IOI videos routes
  app.get("/api/ioi/videos", async (req, res) => {
    try {
      const videos = await storage.getAllIoiVideos();
      res.json(videos);
    } catch (error) {
      console.error("Error fetching IOI videos:", error);
      res.status(500).json({ message: "Failed to fetch IOI videos" });
    }
  });

  // Announcements routes
  app.get("/api/announcements", async (req, res) => {
    try {
      const announcements = await storage.getVisibleAnnouncements();
      res.json(announcements);
    } catch (error) {
      console.error("Error fetching announcements:", error);
      res.status(500).json({ message: "Failed to fetch announcements" });
    }
  });

  // Blog posts routes
  app.get("/api/blog/posts", async (req, res) => {
    try {
      const posts = await storage.getPublishedBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  // Contests routes
  app.get("/api/contests", async (req, res) => {
    try {
      const { type } = req.query;
      let contests;
      if (type === 'active') {
        contests = await storage.getActiveContests();
      } else if (type === 'upcoming') {
        contests = await storage.getUpcomingContests();
      } else {
        contests = await storage.getAllContests();
      }
      res.json(contests);
    } catch (error) {
      console.error("Error fetching contests:", error);
      res.status(500).json({ message: "Failed to fetch contests" });
    }
  });

  // Calendar events routes
  app.get("/api/calendar/events", async (req, res) => {
    try {
      const { year, month } = req.query;
      let events;
      if (year && month) {
        const yearNum = parseInt(year as string);
        const monthNum = parseInt(month as string);
        events = await storage.getCalendarEventsByMonth(yearNum, monthNum);
      } else {
        events = await storage.getAllCalendarEvents();
      }
      res.json(events);
    } catch (error) {
      console.error("Error fetching calendar events:", error);
      res.status(500).json({ message: "Failed to fetch calendar events" });
    }
  });

  // Statistics endpoint
  app.get("/api/stats", async (req, res) => {
    try {
      const codeforcesUsers = await storage.getAllCodeforcesUsers();
      const contests = await storage.getAllContests();
      const trainingVideos = await storage.getAllTrainingVideos();
      
      const stats = {
        activeMembers: codeforcesUsers.length,
        contestsThisMonth: contests.filter(c => {
          const contestDate = new Date(c.startTime);
          const now = new Date();
          return contestDate.getMonth() === now.getMonth() && 
                 contestDate.getFullYear() === now.getFullYear();
        }).length,
        problemsSolved: codeforcesUsers.reduce((sum, user) => sum + user.problemsSolved, 0),
        averageRating: Math.round(
          codeforcesUsers.reduce((sum, user) => sum + user.rating, 0) / codeforcesUsers.length
        ),
        totalContests: contests.length,
        trainingVideosCount: trainingVideos.length
      };
      
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch statistics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
