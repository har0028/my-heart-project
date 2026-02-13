import { motion } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import NextButton from "@/components/NextButton";

const milestones = [
  {
    title: "The Day We Met",
    text: "A random conversation that was never supposed to mean anything. But something in your words felt like home. I didn't know it then, but my life was about to change forever.",
    emoji: "💫",
  },
  {
    title: "First Late Night Talk",
    text: "3 AM. Both of us should've been asleep. But we couldn't stop. Every message felt like discovering a secret the universe had been keeping just for us.",
    emoji: "🌙",
  },
  {
    title: "When I Knew",
    text: "There wasn't one big moment. It was the way you cared. The way you remembered the small things. The way my heart raced every time I saw your name on my screen.",
    emoji: "❤️",
  },
  {
    title: "When It Became Us",
    text: "Two hearts, miles apart, choosing each other every single day. Not because it was easy. Because nothing else made sense without you.",
    emoji: "💕",
  },
];

const OurStory = () => (
  <PageWrapper>
    <div className="px-6 py-16 max-w-md mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-4xl text-primary glow-text text-center mb-12"
      >
        Our Story
      </motion.h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />

        <div className="space-y-10">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="pl-8 relative"
            >
              <div className="timeline-dot absolute left-0 top-1" />
              <span className="text-2xl mb-1 block">{m.emoji}</span>
              <h3 className="font-script text-xl text-accent mb-2">{m.title}</h3>
              <p className="text-foreground/75 text-sm leading-relaxed font-display italic">
                {m.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <NextButton to="/gallery" label="Our Memories" />
    </div>
  </PageWrapper>
);

export default OurStory;
