import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Play, Clock, User } from "lucide-react";
import type { TrainingVideo, BlogPost } from "@shared/schema";
import YouTubePlayer from "./youtube-player";
import { useState } from "react";

export default function TrainingSection() {
  const [selectedVideoId, setSelectedVideoId] = useState<string>("dQw4w9WgXcQ");
  const [selectedVideoTitle, setSelectedVideoTitle] = useState<string>("Advanced Dynamic Programming Techniques");

  const { data: trainingVideos = [], isLoading } = useQuery<TrainingVideo[]>({
    queryKey: ["/api/training/videos"],
  });

  const { data: blogPosts = [] } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog/posts"],
  });

  const algorithmVideos = trainingVideos.filter(video => video.category === "algorithms");
  const dataStructureVideos = trainingVideos.filter(video => video.category === "data_structures");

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
            <motion.div
              className="bg-white border-4 border-black brutal-shadow p-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 gold text-black p-2 border-2 border-black">ALGORITHMS</h3>
              <div className="space-y-2">
                {algorithmVideos.map((video, index) => (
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
              </div>
            </motion.div>

            <motion.div
              className="bg-white border-4 border-black brutal-shadow p-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 neon-green text-black p-2 border-2 border-black">DATA STRUCTURES</h3>
              <div className="space-y-2">
                {dataStructureVideos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    className="border-2 border-black p-3 hover:bg-green-200 transition-colors cursor-pointer"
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
              </div>
            </motion.div>
          </div>
        </div>

        {/* Blog Section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-black text-white p-4 border-4 border-black mb-8">
            <h3 className="font-black text-2xl">CODING BLOG</h3>
            <p className="font-mono">// INSIGHTS FROM THE TRENCHES</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                className="bg-white border-4 border-black brutal-shadow hover-brutal transition-all duration-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="electric-pink text-white p-4 border-b-4 border-black">
                  <h4 className="font-black">{post.title}</h4>
                </div>
                <div className="p-6">
                  <p className="font-mono text-sm mb-4">{post.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <User size={12} />
                      <span className="text-xs font-mono">by {post.author}</span>
                    </div>
                    <span className="text-xs font-mono">
                      {new Date(post.createdAt!).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
