import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const codeforcesUsers = pgTable("codeforces_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  handle: text("handle").notNull().unique(),
  rating: integer("rating").notNull().default(0),
  maxRating: integer("max_rating").notNull().default(0),
  rank: text("rank").notNull().default("unrated"),
  maxRank: text("max_rank").notNull().default("unrated"),
  lastOnlineTime: timestamp("last_online_time"),
  registrationTime: timestamp("registration_time"),
  problemsSolved: integer("problems_solved").notNull().default(0),
  lastContest: text("last_contest"),
  isAmritaStudent: boolean("is_amrita_student").notNull().default(true),
});

export const trainingVideos = pgTable("training_videos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  youtubeId: text("youtube_id").notNull(),
  duration: text("duration"),
  category: text("category").notNull(), // "algorithms", "data_structures", "dp", etc.
  difficulty: text("difficulty").notNull(), // "beginner", "intermediate", "advanced", "expert"
  instructor: text("instructor"),
  tags: jsonb("tags").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const ioiVideos = pgTable("ioi_videos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  youtubeId: text("youtube_id").notNull(),
  duration: text("duration"),
  problemYear: integer("problem_year"),
  problemName: text("problem_name"),
  difficulty: text("difficulty").notNull(),
  tags: jsonb("tags").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const announcements = pgTable("announcements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  content: text("content").notNull(),
  type: text("type").notNull(), // "urgent", "info", "event", "contest"
  author: text("author").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  isVisible: boolean("is_visible").notNull().default(true),
});

export const blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  author: text("author").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  isPublished: boolean("is_published").notNull().default(false),
});

export const contests = pgTable("contests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  duration: integer("duration").notNull(), // in minutes
  maxParticipants: integer("max_participants"),
  currentParticipants: integer("current_participants").notNull().default(0),
  contestType: text("contest_type").notNull(), // "practice", "official", "ioi", "speed"
  codeforcesGymId: text("codeforces_gym_id"),
  isActive: boolean("is_active").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const calendarEvents = pgTable("calendar_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  eventType: text("event_type").notNull(), // "contest", "workshop", "meeting", "deadline"
  location: text("location"),
  isAllDay: boolean("is_all_day").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertCodeforcesUserSchema = createInsertSchema(codeforcesUsers).omit({ id: true });
export const insertTrainingVideoSchema = createInsertSchema(trainingVideos).omit({ id: true, createdAt: true });
export const insertIoiVideoSchema = createInsertSchema(ioiVideos).omit({ id: true, createdAt: true });
export const insertAnnouncementSchema = createInsertSchema(announcements).omit({ id: true, createdAt: true });
export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({ id: true, createdAt: true });
export const insertContestSchema = createInsertSchema(contests).omit({ id: true, createdAt: true });
export const insertCalendarEventSchema = createInsertSchema(calendarEvents).omit({ id: true, createdAt: true });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type CodeforcesUser = typeof codeforcesUsers.$inferSelect;
export type InsertCodeforcesUser = z.infer<typeof insertCodeforcesUserSchema>;
export type TrainingVideo = typeof trainingVideos.$inferSelect;
export type InsertTrainingVideo = z.infer<typeof insertTrainingVideoSchema>;
export type IoiVideo = typeof ioiVideos.$inferSelect;
export type InsertIoiVideo = z.infer<typeof insertIoiVideoSchema>;
export type Announcement = typeof announcements.$inferSelect;
export type InsertAnnouncement = z.infer<typeof insertAnnouncementSchema>;
export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type Contest = typeof contests.$inferSelect;
export type InsertContest = z.infer<typeof insertContestSchema>;
export type CalendarEvent = typeof calendarEvents.$inferSelect;
export type InsertCalendarEvent = z.infer<typeof insertCalendarEventSchema>;
