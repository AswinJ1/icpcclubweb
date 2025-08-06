import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocation } from "wouter";
import MechanicalButton from "./mechanical-button";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

  const navItems = [
    { href: "#ranklist", label: "CLUB RANKINGS", color: "electric-pink", type: "scroll" },
    { href: "#training", label: "TRAINING", color: "white", type: "scroll" },
    { href: "/news", label: "ICPC NEWS", color: "neon-green", type: "route" },
    { href: "/live-contests", label: "LIVE CONTESTS", color: "gold", type: "route" },
    { href: "#announcements", label: "ANNOUNCEMENTS", color: "white", type: "scroll" },
    { href: "#ioi", label: "IOI PREP", color: "white", type: "scroll" },
  ];

  const handleNavigation = (item: any) => {
    if (item.type === "route") {
      setLocation(item.href);
    } else {
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white border-b-4 border-black z-50 brutal-shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <motion.div 
              className="bg-black text-white px-4 py-2 font-black text-xl border-2 border-black"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              AMRITA ICPC
            </motion.div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <MechanicalButton
                    onClick={() => handleNavigation(item)}
                    variant={item.color as any}
                    size="sm"
                    className="text-xs"
                  >
                    {item.label}
                  </MechanicalButton>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="bg-black text-white p-2 border-4 border-black"
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-white border-t-4 border-black"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-2 pt-2 pb-3 space-y-2">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <MechanicalButton
                    onClick={() => handleNavigation(item)}
                    variant={item.color as any}
                    className="w-full text-sm"
                  >
                    {item.label}
                  </MechanicalButton>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
