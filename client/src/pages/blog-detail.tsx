import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  createdAt: string;
  isPublished: boolean;
}

export default function BlogDetailPage() {
  const [location] = useLocation();
  const blogId = location.split('/').pop();
  const [, setLocation] = useLocation();

  const { data: blogPost, isLoading } = useQuery<BlogPost>({
    queryKey: [`/api/blog/posts/${blogId}`],
    enabled: !!blogId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white text-black">
        <Navigation />
        <main className="pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-12">
              <div className="loading-dots text-black text-2xl">
                Loading Blog Post<span>.</span><span>.</span><span>.</span>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!blogPost) {
    return (
      <div className="min-h-screen bg-white text-black">
        <Navigation />
        <main className="pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-12">
              <div className="bg-white border-4 border-black brutal-shadow p-8">
                <h2 className="font-black text-2xl mb-4">BLOG POST NOT FOUND</h2>
                <p className="font-mono mb-6">The blog post you're looking for doesn't exist.</p>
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

  const sharePost = () => {
    navigator.share?.({
      title: blogPost.title,
      text: blogPost.excerpt,
      url: window.location.href,
    }) || navigator.clipboard.writeText(window.location.href);
  };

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

          {/* Blog Post */}
          <motion.article
            className="bg-white border-4 border-black brutal-shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Header */}
            <div className="border-b-4 border-black p-8">
              <div className="electric-pink text-white p-3 border-2 border-black inline-block mb-6">
                <span className="font-mono font-bold">CODING BLOG</span>
              </div>
              
              <h1 className="font-black text-4xl md:text-5xl mb-6 leading-tight">{blogPost.title}</h1>
              
              <p className="font-mono text-lg text-gray-700 mb-6">{blogPost.excerpt}</p>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-6 text-sm font-mono">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span className="font-bold">by {blogPost.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{new Date(blogPost.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</span>
                  </div>
                </div>
                
                <motion.button
                  onClick={sharePost}
                  className="bg-black text-white px-4 py-2 border-2 border-black font-bold hover:bg-neon-green hover:text-black transition-colors flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Share2 size={16} />
                  SHARE
                </motion.button>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="prose prose-lg max-w-none">
                <div className="font-mono text-lg leading-relaxed space-y-6">
                  {blogPost.content.split('\n\n').map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="mb-4"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t-4 border-black p-6 bg-gray-50">
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="text-sm font-mono text-gray-600">
                  Published on {new Date(blogPost.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
                <div className="flex gap-4">
                  <motion.button
                    onClick={() => setLocation('/')}
                    className="bg-black text-white px-6 py-2 border-2 border-black font-bold hover:bg-electric-pink transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    READ MORE BLOGS
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Related Posts */}
          <motion.section
            className="mt-12 bg-white border-4 border-black brutal-shadow p-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="font-black text-2xl mb-6 neon-green text-black p-3 border-2 border-black inline-block">
              MORE CODING INSIGHTS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                className="border-2 border-black p-4 hover:bg-yellow-200 transition-colors"
                whileHover={{ x: 5 }}
              >
                <h3 className="font-bold mb-2">Advanced DP Techniques</h3>
                <p className="font-mono text-sm text-gray-600">Mastering dynamic programming optimization...</p>
              </motion.div>
              <motion.div
                className="border-2 border-black p-4 hover:bg-yellow-200 transition-colors"
                whileHover={{ x: 5 }}
              >
                <h3 className="font-bold mb-2">Contest Strategy Guide</h3>
                <p className="font-mono text-sm text-gray-600">Time management and problem selection tips...</p>
              </motion.div>
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
}