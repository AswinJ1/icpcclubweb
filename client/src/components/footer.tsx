import { motion } from "framer-motion";
import { Github, MessageSquare, Youtube, ExternalLink } from "lucide-react";

export default function Footer() {
  const footerSections = [
    {
      title: "QUICK LINKS",
      color: "electric-pink",
      links: [
        { name: "Rankings", href: "#ranklist" },
        { name: "Training", href: "#training" },
        { name: "News", href: "#announcements" },
        { name: "Calendar", href: "#calendar" },
        { name: "IOI Prep", href: "#ioi" },
        { name: "Contests", href: "#contests" },
      ]
    },
    {
      title: "RESOURCES",
      color: "neon-green",
      links: [
        { name: "Codeforces", href: "https://codeforces.com", external: true },
        { name: "AtCoder", href: "https://atcoder.jp", external: true },
        { name: "CodeChef", href: "https://codechef.com", external: true },
        { name: "USACO", href: "https://usaco.org", external: true },
        { name: "CP Algorithms", href: "https://cp-algorithms.com", external: true },
        { name: "ICPC Archive", href: "https://icpc.global", external: true },
      ]
    }
  ];

  const socialLinks = [
    { icon: Github, href: "#", color: "electric-pink" },
    { icon: MessageSquare, href: "#", color: "neon-green" },
    { icon: Youtube, href: "#", color: "gold" },
  ];

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      window.open(href, '_blank');
    }
  };

  return (
    <footer className="bg-white border-t-8 border-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="bg-black text-white p-4 border-4 border-black brutal-shadow mb-6"
              whileHover={{ scale: 1.02, rotate: 1 }}
            >
              <h3 className="font-black text-2xl">AMRITA ICPC CLUB</h3>
              <p className="font-mono text-sm mt-2">// CODING THE FUTURE</p>
            </motion.div>
            <p className="font-mono text-sm mb-4">
              Empowering students through competitive programming. Join our community of 
              problem solvers and algorithm enthusiasts.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className={`p-3 border-2 border-black hover:bg-black hover:text-white transition-colors ${social.color} text-black`}
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ y: 0 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Sections */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className={`font-black text-lg mb-4 text-white p-2 border-2 border-black ${section.color}`}>
                {section.title}
              </h4>
              <ul className="space-y-2 font-mono text-sm">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={link.name}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className={`hover:text-${section.color.split(' ')[0]} transition-colors flex items-center gap-2`}
                    >
                      {link.name}
                      {'external' in link && link.external && <ExternalLink size={12} />}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 pt-8 border-t-4 border-black"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-mono text-sm">&copy; 2024 Amrita ICPC Club. All rights reserved.</p>
            <motion.p 
              className="font-mono text-sm mt-2 md:mt-0"
              whileHover={{ scale: 1.05 }}
            >
              Built with 💀 and <span className="font-black">Neo-Brutalism</span>
            </motion.p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
