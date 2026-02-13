import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";

const CELEBRATION_EMOJIS = ["🎉", "❤️", "💕", "✨", "🌹", "💖", "🎊", "💗", "🌸", "💝", "🥳", "💐", "❤️", "✨", "💕", "🎉", "🌹", "💖", "🎊", "💗"];

const FinalProposal = () => {
  const [accepted, setAccepted] = useState(false);

  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        {!accepted ? (
          <>
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", delay: 0.3 }}
              className="text-6xl mb-6"
            >
              💍
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="font-script text-3xl text-primary glow-text mb-6 leading-relaxed max-w-[300px]"
            >
              No matter how far, you are my forever.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-foreground/70 font-display italic text-sm mb-12 max-w-[280px] leading-relaxed"
            >
              Through every mile, every timezone, every silent night — my heart has only ever pointed towards you.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setAccepted(true)}
              className="px-10 py-5 rounded-full romantic-gradient text-primary-foreground font-script text-2xl shadow-2xl animate-pulse-glow"
            >
              Will you always stay with me? 💕
            </motion.button>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="text-center"
          >
            <motion.span
              className="text-7xl block mb-6"
              animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
              transition={{ repeat: 3, duration: 0.6 }}
            >
              💖
            </motion.span>

            <h2 className="font-script text-5xl text-primary glow-text mb-4">
              Forever & Always
            </h2>

            <p className="text-foreground/80 font-display italic text-base mb-3 max-w-[260px] mx-auto leading-relaxed">
              You just made me the happiest person in the entire universe.
            </p>

            <p className="font-script text-accent glow-gold text-xl">
              I love you. Always. 🌹
            </p>
          </motion.div>
        )}

        {/* Celebration burst */}
        <AnimatePresence>
          {accepted &&
            CELEBRATION_EMOJIS.map((emoji, i) => (
              <motion.span
                key={i}
                initial={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                }}
                animate={{
                  opacity: 0,
                  x: (Math.random() - 0.5) * 500,
                  y: -Math.random() * 600 - 100,
                  scale: 0,
                  rotate: Math.random() * 720,
                }}
                transition={{
                  duration: 2.5 + Math.random(),
                  ease: "easeOut",
                  delay: Math.random() * 0.5,
                }}
                className="fixed text-3xl pointer-events-none z-50"
                style={{ bottom: "20%", left: "50%" }}
              >
                {emoji}
              </motion.span>
            ))}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
};

export default FinalProposal;
