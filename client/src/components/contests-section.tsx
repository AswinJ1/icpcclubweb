import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Clock, Users, Trophy, Target, Plus, BarChart3, Zap } from "lucide-react";
import type { Contest } from "@shared/schema";

export default function ContestsSection() {
  const { data: activeContests = [] } = useQuery<Contest[]>({
    queryKey: ["/api/contests", { type: "active" }],
  });

  const { data: upcomingContests = [] } = useQuery<Contest[]>({
    queryKey: ["/api/contests", { type: "upcoming" }],
  });

  const { data: stats } = useQuery<any>({
    queryKey: ["/api/stats"],
  });

  // Mock live standings data
  const liveStandings = [
    {
      rank: 1,
      handle: "amrita_speed_demon",
      score: 387,
      problems: { A: "AC", B: "AC", C: "AC", D: "WA" }
    },
    {
      rank: 2,
      handle: "code_ninja_2024",
      score: 321,
      problems: { A: "AC", B: "AC", C: "TLE", D: "-" }
    }
  ];

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case "AC": return "neon-green text-black";
      case "WA": return "electric-pink text-white";
      case "TLE": return "gold text-black";
      case "RTE": return "bg-purple-500 text-white";
      default: return "bg-gray-300 text-black";
    }
  };

  const formatTimeLeft = (endTime: string) => {
    const end = new Date(endTime);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    
    if (diff <= 0) return "ENDED";
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <section id="contests" className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4 transform rotate-1 heading-brutal">
            LIVE CONTESTS
          </h2>
          <div className="electric-pink text-white p-4 border-4 border-white brutal-shadow inline-block">
            <p className="font-mono text-lg">// BATTLE IN REAL TIME</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Contest */}
          <div className="lg:col-span-2">
            <motion.div
              className="bg-white text-black border-6 border-white brutal-shadow-lg"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="electric-pink text-white p-4 border-b-4 border-white">
                <div className="flex justify-between items-center">
                  <h3 className="font-black text-xl">ACTIVE CONTEST</h3>
                  <motion.div
                    className="bg-black text-white px-3 py-1 border-2 border-white font-mono text-sm flex items-center gap-2"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    LIVE
                  </motion.div>
                </div>
              </div>

              {/* Contest Header */}
              <div className="p-6 border-b-4 border-black">
                <h4 className="font-black text-2xl mb-2">
                  {activeContests[0]?.title || "Amrita Weekly Contest #15"}
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <motion.div
                    className="neon-green text-black p-3 border-2 border-black"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="font-black text-xl">
                      {activeContests[0] ? formatTimeLeft(activeContests[0].endTime.toString()) : "02:34:17"}
                    </div>
                    <div className="font-mono text-xs">TIME LEFT</div>
                  </motion.div>
                  <motion.div
                    className="gold text-black p-3 border-2 border-black"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="font-black text-xl">
                      {activeContests[0]?.currentParticipants || 89}
                    </div>
                    <div className="font-mono text-xs">PARTICIPANTS</div>
                  </motion.div>
                  <motion.div
                    className="bg-white text-black p-3 border-2 border-black"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="font-black text-xl">6</div>
                    <div className="font-mono text-xs">PROBLEMS</div>
                  </motion.div>
                  <motion.div
                    className="electric-pink text-white p-3 border-2 border-black"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="font-black text-xl">542</div>
                    <div className="font-mono text-xs">SUBMISSIONS</div>
                  </motion.div>
                </div>
              </div>

              {/* Live Standings */}
              <div className="p-6">
                <h5 className="font-black text-xl mb-4 bg-black text-white p-2 border-2 border-black flex items-center gap-2">
                  <Trophy size={20} />
                  LIVE STANDINGS
                </h5>
                <div className="overflow-x-auto">
                  <table className="standings-table">
                    <thead>
                      <tr>
                        <th className="font-black">RANK</th>
                        <th className="font-black">PARTICIPANT</th>
                        <th className="font-black">SCORE</th>
                        <th className="font-black">A</th>
                        <th className="font-black">B</th>
                        <th className="font-black">C</th>
                        <th className="font-black">D</th>
                      </tr>
                    </thead>
                    <tbody>
                      {liveStandings.map((participant, index) => (
                        <motion.tr
                          key={participant.handle}
                          className="border-2 border-black hover:bg-yellow-200 transition-colors"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <td className="border-2 border-black p-2 font-black">{participant.rank}</td>
                          <td className="border-2 border-black p-2 font-mono">{participant.handle}</td>
                          <td className="border-2 border-black p-2 font-black text-red-500">{participant.score}</td>
                          {Object.entries(participant.problems).map(([problem, verdict]) => (
                            <td key={problem} className="border-2 border-black p-2 text-center">
                              {verdict !== "-" ? (
                                <span className={`px-2 py-1 text-xs font-bold border border-black ${getVerdictColor(verdict)}`}>
                                  {verdict}
                                </span>
                              ) : (
                                <span>-</span>
                              )}
                            </td>
                          ))}
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contest Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Contests */}
            <motion.div
              className="bg-white text-black border-4 border-white brutal-shadow p-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 gold text-black p-2 border-2 border-black flex items-center gap-2">
                <Clock size={20} />
                UPCOMING
              </h3>
              <div className="space-y-3">
                {upcomingContests.slice(0, 2).map((contest, index) => (
                  <motion.div
                    key={contest.id}
                    className="border-2 border-black p-3 hover:bg-yellow-200 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    <h4 className="font-bold mb-1">{contest.title}</h4>
                    <p className="font-mono text-xs mb-2">
                      {new Date(contest.startTime).toLocaleDateString()} • {contest.duration} min
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono">{contest.contestType}</span>
                      <motion.button
                        className="electric-pink text-white px-2 py-1 text-xs font-bold border border-black"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        REGISTER
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contest Statistics */}
            <motion.div
              className="bg-white text-black border-4 border-white brutal-shadow p-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 electric-pink text-white p-2 border-2 border-black flex items-center gap-2">
                <BarChart3 size={20} />
                CONTEST STATS
              </h3>
              <div className="space-y-4">
                <motion.div
                  className="text-center neon-green text-black p-3 border-2 border-black"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="font-black text-2xl">{stats?.totalContests || 47}</div>
                  <div className="font-mono text-sm">CONTESTS HOSTED</div>
                </motion.div>
                <motion.div
                  className="text-center gold text-black p-3 border-2 border-black"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="font-black text-2xl">83</div>
                  <div className="font-mono text-sm">AVG PARTICIPANTS</div>
                </motion.div>
                <motion.div
                  className="text-center bg-white text-black p-3 border-2 border-black"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="font-black text-2xl">156</div>
                  <div className="font-mono text-sm">PROBLEMS CREATED</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              className="bg-white text-black border-4 border-white brutal-shadow p-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="font-black text-xl mb-4 bg-black text-white p-2 border-2 border-black flex items-center gap-2">
                <Zap size={20} />
                QUICK ACTIONS
              </h3>
              <div className="space-y-3">
                {[
                  { text: "CREATE CONTEST", icon: Plus, color: "electric-pink text-white" },
                  { text: "VIEW ALL CONTESTS", icon: Trophy, color: "neon-green text-black" },
                  { text: "CONTEST ANALYTICS", icon: BarChart3, color: "gold text-black" }
                ].map((action, index) => (
                  <motion.button
                    key={action.text}
                    className={`w-full p-3 border-2 border-black font-bold hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 ${action.color}`}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                  >
                    <action.icon size={16} />
                    {action.text}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
