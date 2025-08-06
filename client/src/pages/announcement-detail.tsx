import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

interface Announcement {
  id: string;
  title: string;
  content: string;
  type: string;
  author: string;
  createdAt: string;
  isVisible: boolean;
}

export default function AnnouncementDetailPage() {
  const [location] = useLocation();
  const announcementId = location.split('/').pop();
  const [, setLocation] = useLocation();

  const { data: announcement, isLoading } = useQuery<Announcement>({
    queryKey: [`/api/announcements/${announcementId}`],
    enabled: !!announcementId,
  });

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
      <div className="min-h-screen bg-white text-black">
        <Navigation />
        <main className="pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-12">
              <div className="loading-dots text-black text-2xl">
                Loading Announcement<span>.</span><span>.</span><span>.</span>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!announcement) {
    return (
      <div className="min-h-screen bg-white text-black">
        <Navigation />
        <main className="pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-12">
              <div className="bg-white border-4 border-black brutal-shadow p-8">
                <h2 className="font-black text-2xl mb-4">ANNOUNCEMENT NOT FOUND</h2>
                <p className="font-mono mb-6">The announcement you're looking for doesn't exist.</p>
                <motion.button
                  onClick={() => setLocation('/')}
                  className="electric-pink text-white px-6 py-3 border-4 border-black font-black hover:bg-black hover:text-electric-pink transition-colors"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  GO BACK HOME
                </motion.button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      
      <main className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <motion.button
            onClick={() => setLocation('/')}
            className="mb-8 bg-white border-4 border-black brutal-shadow px-6 py-3 font-black hover-brutal transition-all duration-200 flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
          >
            <ArrowLeft size={20} />
            BACK TO HOME
          </motion.button>

          {/* Announcement Content */}
          <motion.article
            className="bg-white border-4 border-black brutal-shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Header */}
            <div className="border-b-4 border-black p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`px-4 py-2 border-2 border-black font-bold text-sm ${getAnnouncementColor(announcement.type)}`}>
                  {announcement.type.toUpperCase()}
                </div>
                <span className="font-mono text-sm text-gray-600">
                  {new Date(announcement.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              
              <h1 className="font-black text-3xl md:text-4xl mb-4">{announcement.title}</h1>
              
              <div className="flex items-center gap-4 text-sm font-mono">
                <div className="flex items-center gap-2">
                  <User size={14} />
                  <span>Published by {announcement.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={14} />
                  <span>{new Date(announcement.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="prose prose-lg max-w-none">
                <div className="font-mono text-lg leading-relaxed whitespace-pre-wrap">
                  {announcement.content}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="border-t-4 border-black p-6 bg-gray-50">
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="text-sm font-mono text-gray-600">
                  Last updated: {new Date(announcement.createdAt).toLocaleDateString()}
                </div>
                <div className="flex gap-4">
                  <motion.button
                    onClick={() => setLocation('/')}
                    className="bg-black text-white px-6 py-2 border-2 border-black font-bold hover:bg-electric-pink transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    VIEW MORE ANNOUNCEMENTS
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </main>

      <Footer />
    </div>
  );
}