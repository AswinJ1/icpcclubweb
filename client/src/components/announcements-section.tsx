import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { AlertCircle, Info, Calendar, Trophy } from "lucide-react";
import { useLocation } from "wouter";
import type { Announcement } from "@shared/schema";
import MechanicalButton from "./mechanical-button";

export default function AnnouncementsSection() {
  const [, setLocation] = useLocation();
  
  const { data: announcements = [], isLoading } = useQuery<Announcement[]>({
    queryKey: ["/api/announcements"],
  });

  const { data: stats } = useQuery<any>({
    queryKey: ["/api/stats"],
  });

  const getAnnouncementIcon = (type: string) => {
    switch (type) {
      case "urgent": return <AlertCircle size={16} />;
      case "info": return <Info size={16} />;
      case "event": return <Calendar size={16} />;
      case "contest": return <Trophy size={16} />;
      default: return <Info size={16} />;
    }
  };

  const getAnnouncementColor = (type: string) => {
    switch (type) {
      case "urgent": return "bg-red-500 text-white";
      case "info": return "neon-green text-black";
      case "event": return "gold text-black";
      case "contest": return "electric-pink text-white";
      default: return "bg-blue-500 text-white";
    }
  };

  if (isLoading) {
    return (
      <section id="announcements" className="py-20 gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="loading-dots text-black text-2xl">
              Loading Announcements<span>.</span><span>.</span><span>.</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="announcements" className="py-20 gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black text-black mb-4 transform -rotate-2 heading-brutal">
            ANNOUNCEMENTS
          </h2>
          <div className="bg-black text-white p-4 border-4 border-black brutal-shadow inline-block">
            <p className="font-mono text-lg">// STAY IN THE LOOP</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Latest Announcements */}
          <div className="space-y-6">
            {announcements.map((announcement, index) => (
              <motion.div
                key={announcement.id}
                className="bg-white border-4 border-black brutal-shadow p-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`px-3 py-1 border-2 border-black font-bold text-sm flex items-center gap-2 ${getAnnouncementColor(announcement.type)}`}>
                    {getAnnouncementIcon(announcement.type)}
                    {announcement.type.toUpperCase()}
                  </div>
                  <span className="font-mono text-sm">
                    {new Date(announcement.createdAt!).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="font-black text-xl mb-3">{announcement.title}</h3>
                <p className="font-mono text-sm mb-4">{announcement.content}</p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs">Posted by: {announcement.author}</span>
                  <MechanicalButton
                    onClick={() => setLocation(`/announcement/${announcement.id}`)}
                    variant="black"
                    size="sm"
                  >
                    READ MORE
                  </MechanicalButton>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Updates & Stats */}
          <div className="space-y-6">
            <motion.div
              className="bg-white border-4 border-black brutal-shadow p-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 bg-black text-white p-2 border-2 border-black">QUICK STATS</h3>
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  className="text-center electric-pink text-white p-4 border-2 border-black"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="font-black text-3xl">{stats?.activeMembers || 127}</div>
                  <div className="font-mono text-sm">ACTIVE MEMBERS</div>
                </motion.div>
                <motion.div
                  className="text-center neon-green text-black p-4 border-2 border-black"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="font-black text-3xl">{stats?.contestsThisMonth || 8}</div>
                  <div className="font-mono text-sm">CONTESTS THIS MONTH</div>
                </motion.div>
                <motion.div
                  className="text-center gold text-black p-4 border-2 border-black"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="font-black text-3xl">{stats?.problemsSolved || 2847}</div>
                  <div className="font-mono text-sm">PROBLEMS SOLVED</div>
                </motion.div>
                <motion.div
                  className="text-center bg-white text-black p-4 border-2 border-black"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="font-black text-3xl">{stats?.averageRating || 1456}</div>
                  <div className="font-mono text-sm">AVG RATING</div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="bg-white border-4 border-black brutal-shadow p-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 electric-pink text-white p-2 border-2 border-black">UPCOMING EVENTS</h3>
              <div className="space-y-3">
                <motion.div
                  className="border-2 border-black p-3 hover:bg-yellow-200 transition-colors cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold">Weekly Practice Contest #15</h4>
                      <p className="font-mono text-xs">3 hours • All levels welcome</p>
                    </div>
                    <span className="font-mono text-xs bg-black text-white px-2 py-1">Jan 20</span>
                  </div>
                </motion.div>
                <motion.div
                  className="border-2 border-black p-3 hover:bg-yellow-200 transition-colors cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold">DP Workshop</h4>
                      <p className="font-mono text-xs">Advanced techniques session</p>
                    </div>
                    <span className="font-mono text-xs bg-black text-white px-2 py-1">Jan 25</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
