import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";
import type { BlogPost } from "@shared/schema";
import MechanicalButton from "./mechanical-button";

export default function BlogSection() {
  const [, setLocation] = useLocation();
  
  const { data: blogPosts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog/posts"],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="loading-dots text-black text-2xl">
              Loading Blog Posts<span>.</span><span>.</span><span>.</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black text-black mb-4 transform rotate-1 heading-brutal">
            CODING BLOG
          </h2>
          <div className="electric-pink text-white p-4 border-4 border-black brutal-shadow inline-block">
            <p className="font-mono text-lg">// EXPERT INSIGHTS & TIPS</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className="bg-white border-4 border-black brutal-shadow hover-brutal transition-all duration-200 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Blog Header */}
              <div className="neon-green text-black p-4 border-b-4 border-black">
                <div className="flex items-center justify-between">
                  <div className="bg-black text-white px-3 py-1 font-mono text-xs">
                    BLOG POST
                  </div>
                  <div className="font-mono text-xs">
                    {new Date(post.createdAt!).toLocaleDateString()}
                  </div>
                </div>
              </div>

              {/* Blog Content */}
              <div className="p-6">
                <h3 className="font-black text-xl mb-3 group-hover:text-electric-pink transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="font-mono text-sm mb-4 text-gray-700 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 mb-4 text-xs font-mono">
                  <User size={12} />
                  <span>by {post.author}</span>
                  <span className="mx-2">•</span>
                  <Calendar size={12} />
                  <span>{new Date(post.createdAt!).toLocaleDateString()}</span>
                </div>

                <MechanicalButton
                  onClick={() => setLocation(`/blog/${post.id}`)}
                  variant="black"
                  size="sm"
                  className="w-full"
                >
                  READ FULL POST
                  <ArrowRight size={14} />
                </MechanicalButton>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="bg-white border-4 border-black brutal-shadow p-8">
            <h3 className="font-black text-2xl mb-4">WANT TO CONTRIBUTE?</h3>
            <p className="font-mono mb-6 text-gray-700">
              Share your competitive programming insights and experiences with the community!
            </p>
            <MechanicalButton
              onClick={() => {
                // This would open a submission form or contact form
                alert("Blog submission feature coming soon!");
              }}
              variant="electric-pink"
              size="lg"
            >
              SUBMIT YOUR BLOG
            </MechanicalButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}