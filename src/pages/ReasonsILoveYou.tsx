import { motion } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import NextButton from "@/components/NextButton";

const reasons = [
  "Your laugh — the sound that makes everything okay",
  "The way you say my name like it matters",
  "How you care about the smallest, tiniest things",
  "Your voice — my favourite sound in the entire world",
  "The way you fall asleep on call and I just listen",
  "How you always know when something's wrong",
  "Your patience with all my overthinking",
  "The selfies you send when I'm having a bad day",
  "How you make thousands of miles feel like nothing",
  "Your strength that quietly inspires me every day",
  "The way your face lights up when you're happy",
  "Your honesty — even when the truth is hard",
  "How you never gave up on us, not even once",
  "Those little good morning texts that start my day",
  "Your dreams — because I want to be part of them all",
  "The way you trust me completely and fully",
  "How you make ordinary moments feel magical",
  "Your kindness towards everyone around you",
  "The future you make me excited to live",
  "Simply because you exist — and you're mine ❤️",
];

const ReasonsILoveYou = () => (
  <PageWrapper>
    <div className="px-6 py-16 max-w-md mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-4xl text-primary glow-text text-center mb-10"
      >
        Reasons I Love You ❤️
      </motion.h2>

      <div className="space-y-4">
        {reasons.map((reason, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10px" }}
            transition={{ delay: 0.03 * i, duration: 0.4 }}
            className="glass-card px-5 py-3 flex items-center gap-3"
          >
            <span className="text-primary font-script text-lg flex-shrink-0">
              {i + 1}.
            </span>
            <p className="text-foreground/80 text-sm font-display italic">
              {reason}
            </p>
          </motion.div>
        ))}
      </div>

      <NextButton to="/forever" label="One Last Thing..." />
    </div>
  </PageWrapper>
);

export default ReasonsILoveYou;
