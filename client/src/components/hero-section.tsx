import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import MechanicalButton from "./mechanical-button";

export default function HeroSection() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        parallaxRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const titleVariants = {
    hidden: { y: 100, opacity: 0, rotate: 10 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      rotate: i % 2 === 0 ? -2 : i % 3 === 0 ? 1 : -1,
      transition: {
        delay: i * 0.3,
        duration: 0.8,
        type: "spring",
        bounce: 0.4,
      },
    }),
  };

  const heroTexts = [
    { text: "AMRITA", className: "bg-black text-white" },
    { text: "ICPC", className: "electric-pink text-white" },
    { text: "CLUB", className: "neon-green text-black" },
  ];

  return (
    <section className="min-h-screen bg-white flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Parallax Background */}
      <div 
        ref={parallaxRef}
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(`
            <svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'>
              <text x='10' y='30' font-family='monospace' font-size='20' fill='#000'>{}</text>
              <text x='60' y='70' font-family='monospace' font-size='15' fill='#000'>∑</text>
              <text x='30' y='80' font-family='monospace' font-size='18' fill='#000'>λ</text>
            </svg>
          `)}")`,
          backgroundSize: "200px 200px",
          backgroundRepeat: "repeat",
        }}
      />

      <div className="text-center z-10 max-w-4xl mx-auto px-4">
        <div className="hero-title mb-12">
          {heroTexts.map((item, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={titleVariants}
              initial="hidden"
              animate="visible"
              className="block"
            >
              <span
                className={`inline-block text-6xl md:text-8xl lg:text-9xl font-black px-4 py-2 brutal-shadow-lg mt-4 ${item.className}`}
              >
                {item.text}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="bg-white border-8 border-black p-8 brutal-shadow-lg transform rotate-1"
          initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <p className="text-2xl md:text-3xl font-black">
            COMPETITIVE PROGRAMMING • TRAINING • CONTESTS
          </p>
          <p className="text-lg mt-4 font-mono">
            // WHERE ALGORITHMS MEET AMBITION
          </p>
        </motion.div>

        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <MechanicalButton
            onClick={() => document.querySelector("#ranklist")?.scrollIntoView({ behavior: "smooth" })}
            variant="electric-pink"
            size="lg"
            className="text-xl"
          >
            JOIN THE REVOLUTION
          </MechanicalButton>
          
          <MechanicalButton
            onClick={() => document.querySelector("#ranklist")?.scrollIntoView({ behavior: "smooth" })}
            variant="white"
            size="lg"
            className="text-xl"
          >
            VIEW RANKINGS
          </MechanicalButton>
          
          <MechanicalButton
            onClick={() => setLocation("/live-contests")}
            variant="neon-green"
            size="lg"
            className="text-xl"
          >
            LIVE CONTESTS
          </MechanicalButton>
        </motion.div>
      </div>
    </section>
  );
}
