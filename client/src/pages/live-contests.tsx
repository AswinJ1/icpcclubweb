import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Clock, Users, ExternalLink, Calendar, Zap, Trophy } from "lucide-react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

interface LiveContest {
  platform: string;
  title: string;
  startTime: string;
  duration: number;
  url: string;
  participants: number;
  status: 'upcoming' | 'live' | 'finished';
}

export default function LiveContestsPage() {
  const { data: contests = [], isLoading } = useQuery<LiveContest[]>({
    queryKey: ["/api/live-contests"],
    refetchInterval: 60000, // Refetch every minute
  });

  const liveContests = contests.filter(c => c.status === 'live');
  const upcomingContests = contests.filter(c => c.status === 'upcoming');
  const finishedContests = contests.filter(c => c.status === 'finished');

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const formatTimeUntil = (startTime: string) => {
    const start = new Date(startTime);
    const now = new Date();
    const diff = start.getTime() - now.getTime();
    
    if (diff <= 0) return "Started";
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'codeforces': return 'electric-pink';
      case 'leetcode': return 'gold';
      case 'hackerrank': return 'neon-green';
      case 'codechef': return 'bg-orange-500';
      case 'atcoder': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-red-500 animate-pulse';
      case 'upcoming': return 'neon-green';
      case 'finished': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black text-black mb-6 transform rotate-1 heading-brutal">
              LIVE CONTESTS
            </h1>
            <div className="bg-black text-white p-4 border-4 border-black brutal-shadow inline-block">
              <p className="font-mono text-lg flex items-center gap-2">
                <Zap size={20} />
                // REAL-TIME CONTEST UPDATES
              </p>
            </div>
          </motion.div>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="loading-dots text-black text-2xl">
                Loading Live Contests<span>.</span><span>.</span><span>.</span>
              </div>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Live Contests */}
              {liveContests.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="mb-6">
                    <h2 className="text-3xl font-black mb-4 electric-pink text-white p-3 border-4 border-black inline-block">
                      🔴 LIVE NOW
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {liveContests.map((contest, index) => (
                      <motion.div
                        key={`live-${index}`}
                        className="bg-white border-6 border-black brutal-shadow-lg p-6 hover-brutal"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className={`px-3 py-1 border-2 border-black font-bold text-sm text-white ${getPlatformColor(contest.platform)}`}>
                            {contest.platform}
                          </div>
                          <div className="bg-red-500 text-white px-3 py-1 border-2 border-black font-bold text-xs animate-pulse flex items-center gap-2">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            LIVE
                          </div>
                        </div>
                        
                        <h3 className="font-black text-xl mb-4">{contest.title}</h3>
                        
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="text-center neon-green text-black p-3 border-2 border-black">
                            <div className="font-black text-lg">{formatDuration(contest.duration)}</div>
                            <div className="font-mono text-xs">DURATION</div>
                          </div>
                          <div className="text-center gold text-black p-3 border-2 border-black">
                            <div className="font-black text-lg">{contest.participants.toLocaleString()}</div>
                            <div className="font-mono text-xs">PARTICIPANTS</div>
                          </div>
                        </div>
                        
                        <motion.a
                          href={contest.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-black text-white px-6 py-3 border-4 border-black font-black hover:bg-red-500 transition-colors flex items-center justify-center gap-2"
                          whileHover={{ y: -2 }}
                          whileTap={{ y: 0 }}
                        >
                          JOIN CONTEST
                          <ExternalLink size={16} />
                        </motion.a>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              )}

              {/* Upcoming Contests */}
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="mb-6">
                  <h2 className="text-3xl font-black mb-4 neon-green text-black p-3 border-4 border-black inline-block">
                    📅 UPCOMING
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcomingContests.map((contest, index) => (
                    <motion.div
                      key={`upcoming-${index}`}
                      className="bg-white border-4 border-black brutal-shadow p-6 hover-brutal"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className={`px-3 py-1 border-2 border-black font-bold text-sm text-white ${getPlatformColor(contest.platform)}`}>
                          {contest.platform}
                        </div>
                        <div className="neon-green text-black px-3 py-1 border-2 border-black font-bold text-xs">
                          {formatTimeUntil(contest.startTime)}
                        </div>
                      </div>
                      
                      <h3 className="font-bold text-lg mb-3 line-clamp-2">{contest.title}</h3>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 font-mono text-sm">
                          <Calendar size={14} />
                          {new Date(contest.startTime).toLocaleDateString()} at {new Date(contest.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                        <div className="flex items-center gap-2 font-mono text-sm">
                          <Clock size={14} />
                          Duration: {formatDuration(contest.duration)}
                        </div>
                        {contest.participants > 0 && (
                          <div className="flex items-center gap-2 font-mono text-sm">
                            <Users size={14} />
                            {contest.participants.toLocaleString()} registered
                          </div>
                        )}
                      </div>
                      
                      <motion.a
                        href={contest.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-black text-white px-4 py-2 border-2 border-black font-bold hover:bg-neon-green hover:text-black transition-colors flex items-center justify-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        REGISTER
                        <ExternalLink size={14} />
                      </motion.a>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* Contest Statistics */}
              <motion.section
                className="bg-white border-4 border-black brutal-shadow p-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h2 className="text-3xl font-black mb-6 gold text-black p-3 border-4 border-black inline-block">
                  📊 CONTEST STATS
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <motion.div
                    className="text-center electric-pink text-white p-6 border-4 border-black"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="font-black text-3xl">{liveContests.length}</div>
                    <div className="font-mono">LIVE NOW</div>
                  </motion.div>
                  <motion.div
                    className="text-center neon-green text-black p-6 border-4 border-black"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="font-black text-3xl">{upcomingContests.length}</div>
                    <div className="font-mono">UPCOMING</div>
                  </motion.div>
                  <motion.div
                    className="text-center gold text-black p-6 border-4 border-black"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="font-black text-3xl">
                      {contests.reduce((sum, c) => sum + c.participants, 0).toLocaleString()}
                    </div>
                    <div className="font-mono">TOTAL PARTICIPANTS</div>
                  </motion.div>
                  <motion.div
                    className="text-center bg-black text-white p-6 border-4 border-black"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="font-black text-3xl">{contests.length}</div>
                    <div className="font-mono">TOTAL CONTESTS</div>
                  </motion.div>
                </div>
              </motion.section>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}