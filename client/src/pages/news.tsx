import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ExternalLink, Filter, Search, Rss } from "lucide-react";
import { useState } from "react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

interface NewsArticle {
  id: string;
  title: string;
  url: string;
  description: string;
  publishedAt: string;
  source: string;
  category: string;
  imageUrl?: string;
}

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const { data: articles = [], isLoading } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
    refetchInterval: 300000, // Refetch every 5 minutes
  });

  const categories = [
    { id: "all", label: "ALL NEWS", color: "electric-pink" },
    { id: "competitive-programming", label: "CONTESTS", color: "neon-green" },
    { id: "algorithms", label: "ALGORITHMS", color: "gold" },
    { id: "interview-prep", label: "INTERVIEWS", color: "bg-purple-500" },
    { id: "ai-ml", label: "AI/ML", color: "bg-blue-500" },
    { id: "web-development", label: "WEB DEV", color: "bg-red-500" },
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return "Just now";
  };

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat?.color || "bg-gray-500";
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
            <h1 className="text-5xl md:text-7xl font-black text-black mb-6 transform -rotate-1 heading-brutal">
              ICPC NEWS LIVE
            </h1>
            <div className="electric-pink text-white p-4 border-4 border-black brutal-shadow inline-block">
              <p className="font-mono text-lg flex items-center gap-2">
                <Rss size={20} />
                // REAL-TIME PROGRAMMING UPDATES
              </p>
            </div>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white border-4 border-black brutal-shadow p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2" size={20} />
                    <input
                      type="text"
                      placeholder="Search news..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-4 border-black font-mono text-lg focus:outline-none focus:ring-2 focus:ring-electric-pink"
                    />
                  </div>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <motion.button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-4 py-2 border-4 border-black font-black text-sm transition-all duration-200 ${
                        selectedCategory === category.id
                          ? `${category.color} text-white`
                          : "bg-white text-black hover:bg-gray-100"
                      }`}
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 0 }}
                    >
                      {category.label}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* News Grid */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="loading-dots text-black text-2xl">
                Loading Latest News<span>.</span><span>.</span><span>.</span>
              </div>
            </div>
          ) : (
            <AnimatePresence>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article, index) => (
                  <motion.article
                    key={article.id}
                    className="bg-white border-4 border-black brutal-shadow hover-brutal transition-all duration-200 overflow-hidden group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    layout
                  >
                    {/* Article Image */}
                    {article.imageUrl && (
                      <div className="aspect-video bg-gray-200 border-b-4 border-black overflow-hidden">
                        <img
                          src={article.imageUrl}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}

                    {/* Article Content */}
                    <div className="p-6">
                      {/* Category and Source */}
                      <div className="flex justify-between items-center mb-3">
                        <span className={`px-2 py-1 text-xs font-bold border-2 border-black text-white ${getCategoryColor(article.category)}`}>
                          {article.category.replace('-', ' ').toUpperCase()}
                        </span>
                        <div className="flex items-center gap-2 text-xs font-mono">
                          <Clock size={12} />
                          {formatTimeAgo(article.publishedAt)}
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="font-black text-lg mb-3 line-clamp-2 group-hover:text-electric-pink transition-colors">
                        {article.title}
                      </h3>

                      {/* Description */}
                      <p className="font-mono text-sm mb-4 line-clamp-3 text-gray-700">
                        {article.description}
                      </p>

                      {/* Footer */}
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-xs bg-black text-white px-2 py-1">
                          {article.source}
                        </span>
                        <motion.a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="electric-pink text-white px-4 py-2 border-2 border-black font-bold hover:bg-black hover:text-electric-pink transition-colors flex items-center gap-2"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          READ MORE
                          <ExternalLink size={14} />
                        </motion.a>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </AnimatePresence>
          )}

          {filteredArticles.length === 0 && !isLoading && (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="bg-white border-4 border-black brutal-shadow p-8">
                <h3 className="font-black text-2xl mb-4">NO ARTICLES FOUND</h3>
                <p className="font-mono">Try adjusting your search or filter criteria.</p>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}