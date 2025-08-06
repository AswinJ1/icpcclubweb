import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Play, Clock, Filter } from "lucide-react";
import type { TrainingVideo } from "@shared/schema";
import YouTubePlayer from "./youtube-player";
import MechanicalButton from "./mechanical-button";
import { useState } from "react";

export default function TrainingSection() {
  const [selectedVideoId, setSelectedVideoId] = useState<string>("dQw4w9WgXcQ");
  const [selectedVideoTitle, setSelectedVideoTitle] = useState<string>("Advanced Dynamic Programming Techniques");
  const [activeCategory, setActiveCategory] = useState<string>("algorithms");

  const { data: trainingVideos = [], isLoading } = useQuery<TrainingVideo[]>({
    queryKey: ["/api/training/videos"],
  });

  const categories = [
    { id: "algorithms", label: "ALGORITHMS", color: "gold" },
    { id: "data_structures", label: "DATA STRUCTURES", color: "neon-green" },
    { id: "dynamic_programming", label: "DYNAMIC PROGRAMMING", color: "electric-pink" },
    { id: "graph_theory", label: "GRAPH THEORY", color: "bg-purple-500" },
  ];

  const getFilteredVideos = () => {
    return trainingVideos.filter(video => video.category === activeCategory);
  };

  const playVideo = (videoId: string, title: string) => {
    setSelectedVideoId(videoId);
    setSelectedVideoTitle(title);
  };

  if (isLoading) {
    return (
      <section id="training" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="loading-dots text-black text-2xl">
              Loading Training Content<span>.</span><span>.</span><span>.</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="training" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black text-black mb-4 transform rotate-1 heading-brutal">
            TRAINING ZONE
          </h2>
          <div className="neon-green text-black p-4 border-4 border-black brutal-shadow inline-block">
            <p className="font-mono text-lg">// LEVEL UP YOUR SKILLS</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Video */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-black border-8 border-black brutal-shadow-lg">
              <div className="electric-pink text-white p-4 border-b-4 border-black">
                <h3 className="font-black text-xl">FEATURED TRAINING</h3>
              </div>
              <YouTubePlayer videoId={selectedVideoId} title={selectedVideoTitle} />
              <div className="p-4 bg-white border-t-4 border-black">
                <h4 className="font-black text-lg mb-2">{selectedVideoTitle}</h4>
                <p className="font-mono text-sm">Master the art of competitive programming with expert guidance and practical examples...</p>
              </div>
            </div>
          </motion.div>

          {/* Training Categories */}
          <div className="space-y-6">
            {/* Category Filter */}
            <motion.div
              className="bg-white border-4 border-black brutal-shadow p-4"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-lg mb-4 flex items-center gap-2">
                <Filter size={20} />
                CATEGORIES
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {categories.map((category) => (
                  <MechanicalButton
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    variant={activeCategory === category.id ? "electric-pink" : "white"}
                    size="sm"
                    className="w-full text-xs"
                  >
                    {category.label}
                  </MechanicalButton>
                ))}
              </div>
            </motion.div>

            {/* Video List */}
            <motion.div
              className="bg-white border-4 border-black brutal-shadow p-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 p-2 border-2 border-black flex items-center justify-between">
                <span className={`${categories.find(c => c.id === activeCategory)?.color || 'bg-gray-500'} text-black px-2 py-1`}>
                  {categories.find(c => c.id === activeCategory)?.label}
                </span>
                <span className="font-mono text-sm">({getFilteredVideos().length} videos)</span>
              </h3>
              <div className="space-y-2">
                {getFilteredVideos().map((video, index) => (
                  <motion.div
                    key={video.id}
                    className="border-2 border-black p-3 hover:bg-yellow-400 transition-colors cursor-pointer"
                    onClick={() => playVideo(video.youtubeId, video.title)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center">
                      <Play className="text-red-500 mr-3" size={16} />
                      <div>
                        <p className="font-bold text-sm">{video.title}</p>
                        <div className="flex items-center gap-2">
                          <Clock size={12} />
                          <p className="text-xs font-mono">{video.duration}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {getFilteredVideos().length === 0 && (
                  <div className="text-center py-8 text-gray-500 font-mono">
                    No videos available in this category
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Training Progress & Call to Action */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="bg-white border-4 border-black brutal-shadow p-6">
            <h3 className="font-black text-xl mb-4 neon-green text-black p-2 border-2 border-black">TRAINING STATS</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-mono">Total Videos:</span>
                <span className="font-black">{trainingVideos.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-mono">Categories:</span>
                <span className="font-black">{categories.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-mono">Active Category:</span>
                <span className="font-black">{categories.find(c => c.id === activeCategory)?.label}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border-4 border-black brutal-shadow p-6">
            <h3 className="font-black text-xl mb-4 gold text-black p-2 border-2 border-black">JOIN TRAINING</h3>
            <p className="font-mono mb-4 text-sm">
              Access our complete training library and join live sessions with expert instructors.
            </p>
            <MechanicalButton
              onClick={() => alert("Training enrollment feature coming soon!")}
              variant="electric-pink"
              size="lg"
              className="w-full"
            >
              ENROLL NOW
            </MechanicalButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
