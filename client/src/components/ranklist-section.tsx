import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Trophy, Medal, Award, ExternalLink } from "lucide-react";
import type { CodeforcesUser } from "@shared/schema";
import MechanicalButton from "./mechanical-button";

export default function RanklistSection() {
  const { data: rankings = [], isLoading } = useQuery<CodeforcesUser[]>({
    queryKey: ["/api/codeforces/ranklist"],
  });

  const getRankColor = (rating: number) => {
    if (rating >= 2100) return "text-red-600";
    if (rating >= 1900) return "text-orange-600";
    if (rating >= 1600) return "text-purple-600";
    if (rating >= 1400) return "text-blue-600";
    if (rating >= 1200) return "text-green-600";
    return "text-gray-600";
  };

  const getRankIcon = (index: number) => {
    if (index === 0) return <Trophy className="w-6 h-6 text-yellow-500" />;
    if (index === 1) return <Medal className="w-6 h-6 text-gray-400" />;
    if (index === 2) return <Award className="w-6 h-6 text-amber-600" />;
    return null;
  };

  if (isLoading) {
    return (
      <section id="ranklist" className="py-20 electric-pink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="loading-dots text-white text-2xl">
              Loading<span>.</span><span>.</span><span>.</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="ranklist" className="py-20 electric-pink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4 transform -rotate-1 heading-brutal">
            CLUB MEMBER RANKINGS
          </h2>
          <div className="bg-white text-black p-4 border-4 border-black brutal-shadow inline-block">
            <p className="font-mono text-lg">// AMRITA WARRIORS ON CF</p>
          </div>
        </motion.div>

        <motion.div
          className="bg-white border-8 border-black brutal-shadow-lg p-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-between items-center mb-8">
            <div className="bg-black text-white px-4 py-2 font-black">
              LIVE RANKINGS
            </div>
            <div className="neon-green text-black px-4 py-2 border-2 border-black font-mono">
              Last Updated: {new Date().toLocaleDateString()}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="standings-table">
              <thead>
                <tr>
                  <th className="font-black">RANK</th>
                  <th className="font-black">HANDLE</th>
                  <th className="font-black">RATING</th>
                  <th className="font-black">MAX RATING</th>
                  <th className="font-black">LAST CONTEST</th>
                  <th className="font-black">PROBLEMS SOLVED</th>
                </tr>
              </thead>
              <tbody>
                {rankings.map((user, index) => (
                  <motion.tr
                    key={user.id}
                    className="border-2 border-black hover:bg-yellow-400 transition-colors duration-200"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <td className="border-2 border-black p-4 font-black text-xl">
                      <div className="flex items-center gap-2">
                        {getRankIcon(index)}
                        {index + 1}
                      </div>
                    </td>
                    <td className="border-2 border-black p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className={`w-4 h-4 mr-2 ${getRankColor(user.rating).replace('text-', 'bg-')}`}></div>
                          <span className="font-mono font-bold">{user.handle}</span>
                        </div>
                        <MechanicalButton
                          onClick={() => window.open(`https://codeforces.com/profile/${user.handle}`, '_blank')}
                          variant="black"
                          size="sm"
                          className="text-xs"
                        >
                          <ExternalLink size={12} />
                          VIEW PROFILE
                        </MechanicalButton>
                      </div>
                    </td>
                    <td className={`border-2 border-black p-4 font-black ${getRankColor(user.rating)}`}>
                      {user.rating}
                    </td>
                    <td className="border-2 border-black p-4 font-mono">{user.maxRating}</td>
                    <td className="border-2 border-black p-4 font-mono">{user.lastContest}</td>
                    <td className="border-2 border-black p-4 font-black">{user.problemsSolved}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex justify-center">
            <MechanicalButton
              onClick={() => window.open('https://codeforces.com', '_blank')}
              variant="black"
              size="lg"
            >
              VIEW ON CODEFORCES
              <ExternalLink size={20} />
            </MechanicalButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
