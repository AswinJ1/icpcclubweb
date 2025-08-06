import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { codeforcesAPI } from "./codeforces-api";
import { newsScraper } from "./news-scraper";

export async function registerRoutes(app: Express): Promise<Server> {
  // Codeforces ranklist routes with real API integration
  app.get("/api/codeforces/ranklist", async (req, res) => {
    try {
      const users = await storage.getAllCodeforcesUsers();
      
      // Fetch real data from Codeforces API for existing users
      const handles = users.map(user => user.handle);
      if (handles.length > 0) {
        const realUserData = await codeforcesAPI.getUserInfo(handles);
        
        // Merge real data with stored data
        const updatedUsers = users.map(user => {
          const realData = realUserData.find(ru => ru.handle === user.handle);
          if (realData) {
            return {
              ...user,
              rating: realData.rating,
              maxRating: realData.maxRating,
              rank: realData.rank,
              maxRank: realData.maxRank,
              lastOnlineTime: new Date(realData.lastOnlineTimeSeconds * 1000),
              registrationTime: new Date(realData.registrationTimeSeconds * 1000)
            };
          }
          return user;
        }).sort((a, b) => b.rating - a.rating);
        
        res.json(updatedUsers);
      } else {
        res.json(users);
      }
    } catch (error) {
      console.error("Error fetching codeforces ranklist:", error);
      res.status(500).json({ message: "Failed to fetch ranklist" });
    }
  });

  // Get individual Codeforces user profile
  app.get("/api/codeforces/user/:handle", async (req, res) => {
    try {
      const { handle } = req.params;
      const userInfo = await codeforcesAPI.getUserInfo([handle]);
      const userRating = await codeforcesAPI.getUserRating(handle);
      
      if (userInfo.length > 0) {
        const user = userInfo[0];
        res.json({
          ...user,
          ...userRating,
          lastOnlineTime: new Date(user.lastOnlineTimeSeconds * 1000),
          registrationTime: new Date(user.registrationTimeSeconds * 1000)
        });
      } else {
        res.status(404).json({ message: "User not found" });
      }
    } catch (error) {
      console.error("Error fetching user profile:", error);
      res.status(500).json({ message: "Failed to fetch user profile" });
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

  // News and programming articles
  app.get("/api/news", async (req, res) => {
    try {
      const articles = await newsScraper.scrapeNews();
      res.json(articles);
    } catch (error) {
      console.error("Error fetching news:", error);
      res.status(500).json({ message: "Failed to fetch news" });
    }
  });

  // Live contests from multiple platforms
  app.get("/api/live-contests", async (req, res) => {
    try {
      const contests = await newsScraper.getLiveContests();
      const cfContests = await codeforcesAPI.getContestList();
      
      // Combine and format contests
      const allContests = [
        ...contests,
        ...cfContests.slice(0, 5).map(contest => ({
          platform: 'Codeforces',
          title: contest.name,
          startTime: contest.startTimeSeconds ? new Date(contest.startTimeSeconds * 1000) : new Date(),
          duration: contest.durationSeconds,
          url: `https://codeforces.com/contest/${contest.id}`,
          participants: 0,
          status: contest.phase === 'BEFORE' ? 'upcoming' : contest.phase === 'CODING' ? 'live' : 'finished'
        }))
      ];
      
      res.json(allContests);
    } catch (error) {
      console.error("Error fetching live contests:", error);
      res.status(500).json({ message: "Failed to fetch live contests" });
    }
  });

  // Get announcement details
  app.get("/api/announcements/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const announcements = await storage.getAllAnnouncements();
      const announcement = announcements.find(ann => ann.id === id);
      
      if (announcement) {
        res.json(announcement);
      } else {
        res.status(404).json({ message: "Announcement not found" });
      }
    } catch (error) {
      console.error("Error fetching announcement:", error);
      res.status(500).json({ message: "Failed to fetch announcement" });
    }
  });

  // Get blog post details
  app.get("/api/blog/posts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const posts = await storage.getAllBlogPosts();
      const post = posts.find(p => p.id === id);
      
      if (post) {
        res.json(post);
      } else {
        res.status(404).json({ message: "Blog post not found" });
      }
    } catch (error) {
      console.error("Error fetching blog post:", error);
      res.status(500).json({ message: "Failed to fetch blog post" });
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
