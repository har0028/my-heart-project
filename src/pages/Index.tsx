import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";

const BURST_ITEMS = ["🌹", "❤️", "💕", "🌸", "💗", "✨", "💖", "🌹", "❤️", "💕", "🌸", "💗", "✨", "💖", "🌹", "❤️"];

const Landing = () => {
  const navigate = useNavigate();
  const [burst, setBurst] = useState(false);

  const handleTouch = () => {
    setBurst(true);
    setTimeout(() => navigate("/our-story"), 2000);
  };

  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground font-display text-xs tracking-[0.3em] uppercase mb-6"
        >
          A letter written in code
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 1, type: "spring" }}
          className="font-script text-6xl text-primary glow-text mb-4 animate-pulse-glow"
        >
          My Love
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="text-2xl mb-2 animate-heartbeat"
        >
          ❤️
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="text-foreground/80 font-display italic text-base mb-14 max-w-[280px] leading-relaxed"
        >
          From miles away, straight from my heart&nbsp;❤️
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
          whileTap={{ scale: 0.93 }}
          onClick={handleTouch}
          disabled={burst}
          className="px-10 py-4 rounded-full glass-card text-primary font-script text-2xl border border-primary/25 active:bg-primary/10 transition-all disabled:opacity-50"
        >
          Touch here my love 💕
        </motion.button>

        <AnimatePresence>
          {burst &&
            BURST_ITEMS.map((emoji, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                animate={{
                  opacity: 0,
                  x: (Math.random() - 0.5) * 350,
                  y: (Math.random() - 0.5) * 500,
                  scale: 0,
                  rotate: Math.random() * 540,
                }}
                transition={{ duration: 1.8, ease: "easeOut" }}
                className="fixed text-3xl pointer-events-none z-50"
                style={{ top: "55%", left: "50%" }}
              >
                {emoji}
              </motion.span>
            ))}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
};

export default Landing;
