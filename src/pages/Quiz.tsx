import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import NextButton from "@/components/NextButton";

const questions = [
  {
    q: "Who loves more?",
    options: ["Me", "Obviously me", "Only me", "All of the above"],
    response: "Correct! Because I love you beyond measure 💗",
  },
  {
    q: "What's our love language?",
    options: ["Late night calls", "Long sweet texts", "Comfortable silence", "Everything together"],
    response: "Yes! Every moment with you is love 🌙",
  },
  {
    q: "Who falls asleep first on call?",
    options: ["Me (sorry!)", "You (so cute!)", "We both fight it", "Neither — we talk forever"],
    response: "Your sleepy voice is my favourite lullaby 😴💕",
  },
  {
    q: "What will we do when we first meet?",
    options: ["Hug forever", "Cry happy tears", "Never let go", "All of the above"],
    response: "I'm already counting the seconds until that moment 🥹",
  },
  {
    q: "Are we the cutest couple?",
    options: ["Yes", "Absolutely", "Without a doubt", "Was that even a question?"],
    response: "The universe agrees! We're perfect together ✨",
  },
];

const Quiz = () => {
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [done, setDone] = useState(false);

  const handleAnswer = () => {
    setAnswered(true);
    setTimeout(() => {
      if (current < questions.length - 1) {
        setCurrent((p) => p + 1);
        setAnswered(false);
      } else {
        setDone(true);
      }
    }, 1800);
  };

  return (
    <PageWrapper>
      <div className="px-6 py-16 max-w-md mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-script text-4xl text-primary glow-text text-center mb-10"
        >
          Quiz About Us 💕
        </motion.h2>

        {!done ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="glass-card p-6"
            >
              <p className="text-muted-foreground text-xs mb-1">
                {current + 1} / {questions.length}
              </p>
              <h3 className="font-script text-2xl text-foreground mb-6">
                {questions[current].q}
              </h3>

              <div className="space-y-3">
                {questions[current].options.map((opt, i) => (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleAnswer}
                    disabled={answered}
                    className="w-full py-3 px-4 rounded-xl text-left text-sm font-display bg-muted/50 border border-border hover:border-primary/40 active:bg-primary/10 transition-all disabled:opacity-60"
                  >
                    {opt}
                  </motion.button>
                ))}
              </div>

              <AnimatePresence>
                {answered && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-script text-primary text-center mt-5 text-lg"
                  >
                    {questions[current].response}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 text-center"
          >
            <span className="text-5xl block mb-4">🏆</span>
            <h3 className="font-script text-3xl text-accent glow-gold mb-3">
              Perfect Couple Score
            </h3>
            <p className="font-script text-5xl text-primary glow-text mb-4">100%</p>
            <p className="text-foreground/70 font-display italic text-sm">
              Like there was ever any doubt 💕
            </p>
          </motion.div>
        )}

        {done && <NextButton to="/long-distance" label="Continue" />}
      </div>
    </PageWrapper>
  );
};

export default Quiz;
