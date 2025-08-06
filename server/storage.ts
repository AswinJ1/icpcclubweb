import { 
  type User, 
  type InsertUser,
  type CodeforcesUser,
  type InsertCodeforcesUser,
  type TrainingVideo,
  type InsertTrainingVideo,
  type IoiVideo,
  type InsertIoiVideo,
  type Announcement,
  type InsertAnnouncement,
  type BlogPost,
  type InsertBlogPost,
  type Contest,
  type InsertContest,
  type CalendarEvent,
  type InsertCalendarEvent
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Codeforces users methods
  getAllCodeforcesUsers(): Promise<CodeforcesUser[]>;
  getCodeforcesUser(handle: string): Promise<CodeforcesUser | undefined>;
  createCodeforcesUser(user: InsertCodeforcesUser): Promise<CodeforcesUser>;
  updateCodeforcesUser(handle: string, updates: Partial<CodeforcesUser>): Promise<CodeforcesUser | undefined>;

  // Training videos methods
  getAllTrainingVideos(): Promise<TrainingVideo[]>;
  getTrainingVideosByCategory(category: string): Promise<TrainingVideo[]>;
  createTrainingVideo(video: InsertTrainingVideo): Promise<TrainingVideo>;

  // IOI videos methods
  getAllIoiVideos(): Promise<IoiVideo[]>;
  createIoiVideo(video: InsertIoiVideo): Promise<IoiVideo>;

  // Announcements methods
  getAllAnnouncements(): Promise<Announcement[]>;
  getVisibleAnnouncements(): Promise<Announcement[]>;
  createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement>;

  // Blog posts methods
  getAllBlogPosts(): Promise<BlogPost[]>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;

  // Contests methods
  getAllContests(): Promise<Contest[]>;
  getActiveContests(): Promise<Contest[]>;
  getUpcomingContests(): Promise<Contest[]>;
  createContest(contest: InsertContest): Promise<Contest>;

  // Calendar events methods
  getAllCalendarEvents(): Promise<CalendarEvent[]>;
  getCalendarEventsByMonth(year: number, month: number): Promise<CalendarEvent[]>;
  createCalendarEvent(event: InsertCalendarEvent): Promise<CalendarEvent>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private codeforcesUsers: Map<string, CodeforcesUser>;
  private trainingVideos: Map<string, TrainingVideo>;
  private ioiVideos: Map<string, IoiVideo>;
  private announcements: Map<string, Announcement>;
  private blogPosts: Map<string, BlogPost>;
  private contests: Map<string, Contest>;
  private calendarEvents: Map<string, CalendarEvent>;

  constructor() {
    this.users = new Map();
    this.codeforcesUsers = new Map();
    this.trainingVideos = new Map();
    this.ioiVideos = new Map();
    this.announcements = new Map();
    this.blogPosts = new Map();
    this.contests = new Map();
    this.calendarEvents = new Map();

    // Initialize with some sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample Codeforces users
    const cfUsers = [
      {
        handle: "amrita_coder_1",
        rating: 2341,
        maxRating: 2456,
        rank: "candidate master",
        maxRank: "master",
        problemsSolved: 1247,
        lastContest: "2024-01-10",
        isAmritaStudent: true,
      },
      {
        handle: "amrita_solver_2",
        rating: 1987,
        maxRating: 2123,
        rank: "expert",
        maxRank: "candidate master",
        problemsSolved: 892,
        lastContest: "2024-01-12",
        isAmritaStudent: true,
      },
      {
        handle: "amrita_ninja_3",
        rating: 1756,
        maxRating: 1834,
        rank: "expert",
        maxRank: "expert",
        problemsSolved: 634,
        lastContest: "2024-01-08",
        isAmritaStudent: true,
      }
    ];

    cfUsers.forEach(user => {
      const id = randomUUID();
      const cfUser: CodeforcesUser = { 
        ...user, 
        id,
        lastOnlineTime: new Date(2024, 0, 10),
        registrationTime: new Date(2023, 5, 15)
      };
      this.codeforcesUsers.set(user.handle, cfUser);
    });

    // Sample training videos
    const videos = [
      {
        title: "Advanced Dynamic Programming Techniques",
        description: "Master the art of DP optimization with memoization, tabulation, and space complexity reduction...",
        youtubeId: "dQw4w9WgXcQ",
        duration: "45:30",
        category: "algorithms",
        difficulty: "advanced",
        instructor: "DP Master",
        tags: ["dynamic-programming", "optimization", "memoization"]
      },
      {
        title: "Graph Theory Basics",
        description: "Introduction to graph algorithms including DFS, BFS, and shortest paths",
        youtubeId: "dQw4w9WgXcQ",
        duration: "23:45",
        category: "algorithms",
        difficulty: "beginner",
        instructor: "Graph Guru",
        tags: ["graphs", "dfs", "bfs"]
      },
      {
        title: "Binary Search Deep Dive",
        description: "Everything you need to know about binary search and its variations",
        youtubeId: "dQw4w9WgXcQ",
        duration: "18:32",
        category: "algorithms",
        difficulty: "intermediate",
        instructor: "Search Sensei",
        tags: ["binary-search", "searching"]
      }
    ];

    videos.forEach(video => {
      const id = randomUUID();
      const trainingVideo: TrainingVideo = { ...video, id, createdAt: new Date() };
      this.trainingVideos.set(id, trainingVideo);
    });

    // Sample IOI videos
    const ioiVideos = [
      {
        title: "IOI 2023 Problem Walkthrough",
        description: "Complete analysis of the Dungeons Game problem from IOI 2023",
        youtubeId: "dQw4w9WgXcQ",
        duration: "52:15",
        problemYear: 2023,
        problemName: "Dungeons Game",
        difficulty: "expert",
        tags: ["ioi", "2023", "games"]
      },
      {
        title: "Advanced Segment Tree Operations",
        description: "Lazy propagation, range updates, and complex queries",
        youtubeId: "dQw4w9WgXcQ",
        duration: "48:32",
        difficulty: "hard",
        tags: ["segment-trees", "data-structures"]
      }
    ];

    ioiVideos.forEach(video => {
      const id = randomUUID();
      const ioiVideo: IoiVideo = { 
        ...video, 
        id, 
        createdAt: new Date(),
        problemYear: video.problemYear || null,
        problemName: video.problemName || null
      };
      this.ioiVideos.set(id, ioiVideo);
    });

    // Sample announcements
    const announcements = [
      {
        title: "ICPC Regionals Registration Open",
        content: "Registration for ICPC Asia Amritapuri Regional 2024 is now open. Teams must register before January 30th. Check eligibility criteria and prepare your documentation.",
        type: "urgent",
        author: "admin",
        isVisible: true
      },
      {
        title: "Weekly Contest Schedule Updated",
        content: "Our weekly practice contests are now scheduled for every Saturday at 8 PM IST. Join us for 2.5 hours of intensive problem solving!",
        type: "info",
        author: "contest_admin",
        isVisible: true
      }
    ];

    announcements.forEach(announcement => {
      const id = randomUUID();
      const ann: Announcement = { ...announcement, id, createdAt: new Date() };
      this.announcements.set(id, ann);
    });

    // Sample blog posts
    const blogs = [
      {
        title: "How I Reached Expert on CF",
        excerpt: "Journey from newbie to expert: strategies, practice routines, and mindset shifts that made the difference...",
        content: "Full blog content here...",
        author: "code_warrior",
        isPublished: true
      },
      {
        title: "Contest Strategy Guide",
        excerpt: "Time management, problem selection, and debugging techniques for competitive programming contests...",
        content: "Full blog content here...",
        author: "algo_master",
        isPublished: true
      }
    ];

    blogs.forEach(blog => {
      const id = randomUUID();
      const blogPost: BlogPost = { ...blog, id, createdAt: new Date() };
      this.blogPosts.set(id, blogPost);
    });

    // Sample contests
    const contests = [
      {
        title: "Amrita Weekly Contest #15",
        description: "Weekly practice contest with 6 problems",
        startTime: new Date("2024-01-15T20:00:00Z"),
        endTime: new Date("2024-01-15T23:00:00Z"),
        duration: 180,
        maxParticipants: 100,
        currentParticipants: 89,
        contestType: "practice",
        isActive: true
      },
      {
        title: "IOI Practice Round #3",
        description: "Practice round for IOI preparation",
        startTime: new Date("2024-01-22T20:00:00Z"),
        endTime: new Date("2024-01-22T23:00:00Z"),
        duration: 180,
        contestType: "ioi",
        isActive: false
      }
    ];

    contests.forEach(contest => {
      const id = randomUUID();
      const cont: Contest = { 
        ...contest, 
        id, 
        createdAt: new Date(),
        codeforcesGymId: null,
        maxParticipants: contest.maxParticipants || null,
        currentParticipants: contest.currentParticipants || 0
      };
      this.contests.set(id, cont);
    });

    // Sample calendar events
    const events = [
      {
        title: "Weekly Practice Contest #15",
        description: "3 hours • All levels welcome",
        startTime: new Date("2024-01-20T20:00:00Z"),
        endTime: new Date("2024-01-20T23:00:00Z"),
        eventType: "contest",
        isAllDay: false
      },
      {
        title: "DP Workshop",
        description: "Advanced techniques session",
        startTime: new Date("2024-01-25T18:00:00Z"),
        endTime: new Date("2024-01-25T20:00:00Z"),
        eventType: "workshop",
        isAllDay: false
      }
    ];

    events.forEach(event => {
      const id = randomUUID();
      const calEvent: CalendarEvent = { 
        ...event, 
        id, 
        createdAt: new Date(),
        location: null
      };
      this.calendarEvents.set(id, calEvent);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Codeforces users methods
  async getAllCodeforcesUsers(): Promise<CodeforcesUser[]> {
    return Array.from(this.codeforcesUsers.values()).sort((a, b) => b.rating - a.rating);
  }

  async getCodeforcesUser(handle: string): Promise<CodeforcesUser | undefined> {
    return this.codeforcesUsers.get(handle);
  }

  async createCodeforcesUser(user: InsertCodeforcesUser): Promise<CodeforcesUser> {
    const id = randomUUID();
    const cfUser: CodeforcesUser = { 
      ...user, 
      id,
      rating: user.rating || 0,
      maxRating: user.maxRating || 0,
      rank: user.rank || "unrated",
      maxRank: user.maxRank || "unrated",
      problemsSolved: user.problemsSolved || 0,
      isAmritaStudent: user.isAmritaStudent !== undefined ? user.isAmritaStudent : true,
      lastOnlineTime: user.lastOnlineTime || null,
      registrationTime: user.registrationTime || null,
      lastContest: user.lastContest || null
    };
    this.codeforcesUsers.set(user.handle, cfUser);
    return cfUser;
  }

  async updateCodeforcesUser(handle: string, updates: Partial<CodeforcesUser>): Promise<CodeforcesUser | undefined> {
    const user = this.codeforcesUsers.get(handle);
    if (!user) return undefined;
    const updatedUser = { ...user, ...updates } as CodeforcesUser;
    this.codeforcesUsers.set(handle, updatedUser);
    return updatedUser;
  }

  // Training videos methods
  async getAllTrainingVideos(): Promise<TrainingVideo[]> {
    return Array.from(this.trainingVideos.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getTrainingVideosByCategory(category: string): Promise<TrainingVideo[]> {
    return Array.from(this.trainingVideos.values()).filter(video => video.category === category);
  }

  async createTrainingVideo(video: InsertTrainingVideo): Promise<TrainingVideo> {
    const id = randomUUID();
    const trainingVideo: TrainingVideo = { 
      ...video, 
      id, 
      createdAt: new Date(),
      duration: video.duration || null,
      description: video.description || null,
      instructor: video.instructor || null,
      tags: Array.isArray(video.tags) ? video.tags : null
    };
    this.trainingVideos.set(id, trainingVideo);
    return trainingVideo;
  }

  // IOI videos methods
  async getAllIoiVideos(): Promise<IoiVideo[]> {
    return Array.from(this.ioiVideos.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createIoiVideo(video: InsertIoiVideo): Promise<IoiVideo> {
    const id = randomUUID();
    const ioiVideo: IoiVideo = { 
      ...video, 
      id, 
      createdAt: new Date(),
      duration: video.duration || null,
      description: video.description || null,
      tags: Array.isArray(video.tags) ? video.tags : null,
      problemYear: video.problemYear || null,
      problemName: video.problemName || null
    };
    this.ioiVideos.set(id, ioiVideo);
    return ioiVideo;
  }

  // Announcements methods
  async getAllAnnouncements(): Promise<Announcement[]> {
    return Array.from(this.announcements.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getVisibleAnnouncements(): Promise<Announcement[]> {
    return Array.from(this.announcements.values())
      .filter(ann => ann.isVisible)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement> {
    const id = randomUUID();
    const ann: Announcement = { 
      ...announcement, 
      id, 
      createdAt: new Date(),
      isVisible: announcement.isVisible !== undefined ? announcement.isVisible : true
    };
    this.announcements.set(id, ann);
    return ann;
  }

  // Blog posts methods
  async getAllBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter(post => post.isPublished)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const blogPost: BlogPost = { 
      ...post, 
      id, 
      createdAt: new Date(),
      isPublished: post.isPublished !== undefined ? post.isPublished : false
    };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }

  // Contests methods
  async getAllContests(): Promise<Contest[]> {
    return Array.from(this.contests.values()).sort((a, b) => 
      new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
    );
  }

  async getActiveContests(): Promise<Contest[]> {
    return Array.from(this.contests.values()).filter(contest => contest.isActive);
  }

  async getUpcomingContests(): Promise<Contest[]> {
    const now = new Date();
    return Array.from(this.contests.values())
      .filter(contest => new Date(contest.startTime) > now)
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  }

  async createContest(contest: InsertContest): Promise<Contest> {
    const id = randomUUID();
    const cont: Contest = { 
      ...contest, 
      id, 
      createdAt: new Date(),
      description: contest.description || null,
      maxParticipants: contest.maxParticipants || null,
      currentParticipants: contest.currentParticipants || 0,
      codeforcesGymId: contest.codeforcesGymId || null,
      isActive: contest.isActive !== undefined ? contest.isActive : false
    };
    this.contests.set(id, cont);
    return cont;
  }

  // Calendar events methods
  async getAllCalendarEvents(): Promise<CalendarEvent[]> {
    return Array.from(this.calendarEvents.values()).sort((a, b) => 
      new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
    );
  }

  async getCalendarEventsByMonth(year: number, month: number): Promise<CalendarEvent[]> {
    return Array.from(this.calendarEvents.values()).filter(event => {
      const eventDate = new Date(event.startTime);
      return eventDate.getFullYear() === year && eventDate.getMonth() === month;
    });
  }

  async createCalendarEvent(event: InsertCalendarEvent): Promise<CalendarEvent> {
    const id = randomUUID();
    const calEvent: CalendarEvent = { 
      ...event, 
      id, 
      createdAt: new Date(),
      description: event.description || null,
      location: event.location || null,
      isAllDay: event.isAllDay !== undefined ? event.isAllDay : false
    };
    this.calendarEvents.set(id, calEvent);
    return calEvent;
  }
}

export const storage = new MemStorage();
