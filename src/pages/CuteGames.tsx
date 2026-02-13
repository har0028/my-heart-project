import { useState } from "react";
import { motion } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import NextButton from "@/components/NextButton";

const CuteGames = () => {
  const [loveMeter, setLoveMeter] = useState(0);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [kisses, setKisses] = useState(0);
  const [heartFound, setHeartFound] = useState(false);
  const hiddenIndex = 5; // which cell hides the heart

  return (
    <PageWrapper>
      <div className="px-6 py-16 max-w-md mx-auto space-y-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-script text-4xl text-primary glow-text text-center"
        >
          Let's Play 🎮
        </motion.h2>

        {/* Love Meter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 text-center"
        >
          <h3 className="font-script text-xl text-accent mb-3">Love Meter 💗</h3>
          <p className="text-muted-foreground text-xs mb-4">Tap the heart to show your love!</p>
          <motion.button
            whileTap={{ scale: 1.4 }}
            onClick={() => setLoveMeter((p) => p + 1)}
            className="text-5xl mb-4 block mx-auto"
          >
            ❤️
          </motion.button>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full romantic-gradient rounded-full"
              animate={{ width: `${Math.min(loveMeter, 100)}%` }}
              transition={{ type: "spring" }}
            />
          </div>
          <p className="text-primary font-script text-lg mt-2">
            {loveMeter >= 100 ? "∞ Infinite Love! 💕" : `${loveMeter}% Love`}
          </p>
        </motion.div>

        {/* Scratch Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 text-center"
        >
          <h3 className="font-script text-xl text-accent mb-3">Scratch Card 🎁</h3>
          <p className="text-muted-foreground text-xs mb-4">Tap to reveal a surprise!</p>
          <motion.div
            whileTap={{ scale: 0.95 }}
            onClick={() => setScratchRevealed(true)}
            className="relative w-48 h-28 mx-auto rounded-xl overflow-hidden cursor-pointer"
          >
            {!scratchRevealed ? (
              <div className="w-full h-full romantic-gradient flex items-center justify-center">
                <span className="text-primary-foreground font-script text-lg">Tap me! ✨</span>
              </div>
            ) : (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-full h-full bg-card flex items-center justify-center border border-primary/20 rounded-xl"
              >
                <span className="font-script text-2xl text-primary glow-text">
                  I Love You! 💝
                </span>
              </motion.div>
            )}
          </motion.div>
        </motion.div>

        {/* Find My Heart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 text-center"
        >
          <h3 className="font-script text-xl text-accent mb-3">Find My Heart 💖</h3>
          <p className="text-muted-foreground text-xs mb-4">One of these holds my heart!</p>
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.button
                key={i}
                whileTap={{ scale: 0.85 }}
                onClick={() => {
                  if (i === hiddenIndex) setHeartFound(true);
                }}
                className={`aspect-square rounded-xl text-2xl flex items-center justify-center transition-colors ${
                  heartFound && i === hiddenIndex
                    ? "bg-primary/30 border border-primary"
                    : "bg-muted/50 border border-border"
                }`}
              >
                {heartFound && i === hiddenIndex ? "❤️" : "🌸"}
              </motion.button>
            ))}
          </div>
          {heartFound && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-script text-primary text-lg mt-3"
            >
              You found it! It was always yours 💕
            </motion.p>
          )}
        </motion.div>

        {/* Kiss Counter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 text-center"
        >
          <h3 className="font-script text-xl text-accent mb-3">Kiss Counter 💋</h3>
          <motion.button
            whileTap={{ scale: 1.3, rotate: 15 }}
            onClick={() => setKisses((p) => p + 1)}
            className="text-5xl mb-3 block mx-auto"
          >
            💋
          </motion.button>
          <p className="font-script text-primary text-lg">
            {kisses} {kisses === 1 ? "kiss" : "kisses"} sent! 💌
          </p>
        </motion.div>

        <NextButton to="/quiz" label="Take Our Quiz" />
      </div>
    </PageWrapper>
  );
};

export default CuteGames;
