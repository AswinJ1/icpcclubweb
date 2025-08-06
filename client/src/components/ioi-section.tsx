import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Play, Clock, Award, BarChart3 } from "lucide-react";
import type { IoiVideo } from "@shared/schema";
import YouTubePlayer from "./youtube-player";
import { useState } from "react";

export default function IOISection() {
  const [selectedVideoId, setSelectedVideoId] = useState<string>("dQw4w9WgXcQ");
  const [selectedVideoTitle, setSelectedVideoTitle] = useState<string>("IOI 2023 Problem Walkthrough");

  const { data: ioiVideos = [], isLoading } = useQuery<IoiVideo[]>({
    queryKey: ["/api/ioi/videos"],
  });

  const playVideo = (videoId: string, title: string) => {
    setSelectedVideoId(videoId);
    setSelectedVideoTitle(title);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "neon-green text-black";
      case "medium": return "gold text-black";
      case "hard": return "electric-pink text-white";
      case "expert": return "bg-black text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  if (isLoading) {
    return (
      <section id="ioi" className="py-20 neon-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="loading-dots text-black text-2xl">
              Loading IOI Content<span>.</span><span>.</span><span>.</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="ioi" className="py-20 neon-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black text-black mb-4 transform -rotate-1 heading-brutal">
            IOI ZONE
          </h2>
          <div className="bg-black text-white p-4 border-4 border-black brutal-shadow inline-block">
            <p className="font-mono text-lg">// INTERNATIONAL OLYMPIAD PREP</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured IOI Content */}
          <div className="space-y-6">
            <motion.div
              className="bg-white border-6 border-black brutal-shadow-lg"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-black text-white p-4 border-b-4 border-black">
                <h3 className="font-black text-xl">FEATURED IOI TRAINING</h3>
              </div>
              <YouTubePlayer videoId={selectedVideoId} title={selectedVideoTitle} />
              <div className="p-6">
                <h4 className="font-black text-lg mb-2">{selectedVideoTitle}</h4>
                <p className="font-mono text-sm mb-4">
                  Complete analysis of IOI problems with detailed explanations, solution approaches, and optimization techniques.
                </p>
                <div className="flex items-center justify-between">
                  <span className="electric-pink text-white px-2 py-1 border-2 border-black font-bold text-xs">EXPERT LEVEL</span>
                  <span className="font-mono text-sm">by IOI_Master</span>
                </div>
              </div>
            </motion.div>

            {/* IOI Problem Categories */}
            <motion.div
              className="bg-white border-4 border-black brutal-shadow p-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 electric-pink text-white p-2 border-2 border-black">PROBLEM CATEGORIES</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "GRAPH THEORY",
                  "DYNAMIC PROGRAMMING",
                  "GEOMETRY",
                  "DATA STRUCTURES"
                ].map((category, index) => (
                  <motion.div
                    key={category}
                    className="bg-black text-white p-3 border-2 border-black text-center font-bold hover:bg-red-500 transition-colors cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* IOI Training Library */}
          <div className="space-y-6">
            <motion.div
              className="bg-white border-4 border-black brutal-shadow p-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 gold text-black p-2 border-2 border-black">TRAINING LIBRARY</h3>
              <div className="space-y-3">
                {ioiVideos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    className="border-2 border-black p-4 hover:bg-yellow-200 transition-colors cursor-pointer"
                    onClick={() => playVideo(video.youtubeId, video.title)}
                    whileHover={{ x: 5 }}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-start">
                      <div className="electric-pink text-white p-2 mr-4 border-2 border-black">
                        <Play size={16} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold mb-1">{video.title}</h4>
                        <p className="font-mono text-xs mb-2">{video.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Clock size={12} />
                            <span className="font-mono text-xs">Duration: {video.duration}</span>
                          </div>
                          <span className={`px-2 py-1 text-xs font-bold border-2 border-black ${getDifficultyColor(video.difficulty)}`}>
                            {video.difficulty.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* IOI Statistics */}
            <motion.div
              className="bg-white border-4 border-black brutal-shadow p-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 neon-green text-black p-2 border-2 border-black flex items-center gap-2">
                <BarChart3 size={20} />
                IOI PREP STATS
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Training Videos Watched", value: 47, icon: Play },
                  { label: "IOI Problems Solved", value: 23, icon: Award },
                  { label: "Practice Sessions", value: 156, icon: Clock },
                  { label: "Average Score", value: "78.5%", icon: BarChart3 }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="flex justify-between items-center border-b-2 border-black pb-2"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center gap-2">
                      <stat.icon size={16} />
                      <span className="font-mono">{stat.label}</span>
                    </div>
                    <span className="font-black text-red-500">{stat.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
