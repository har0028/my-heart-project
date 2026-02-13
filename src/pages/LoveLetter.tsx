import { motion } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import NextButton from "@/components/NextButton";

const paragraphs = [
  "My Dearest,",
  "There are a thousand things I want to say to you, and yet words always feel too small. How do you hold the entire universe in a sentence? How do you tell someone they are the reason your heart beats differently?",
  "I never imagined that someone miles away could feel closer than anyone standing right beside me. But you did that. You changed everything. Before you, my days blurred together. After you, every moment has colour, warmth, and meaning.",
  "Every late night call, every 'goodnight' text, every moment of comfortable silence where we just existed together — it all built something so real that distance couldn't touch it. Something that no amount of miles could ever break.",
  "I won't lie. It hurts sometimes. The ache of not being able to reach out and hold your hand. The way I stare at my phone and wish I could just step through the screen. The empty space beside me where you should be. That space has your name written on it, and nothing else could ever fill it.",
  "But here's what I know with every beat of my heart — you are worth every second of this wait. Every hard night. Every lonely morning. Every time I miss you so much it physically aches. You are worth all of it and more.",
  "You changed my life in ways you'll never fully understand. You made me believe in love that doesn't need proximity to survive. You taught me that the strongest bonds aren't built on touch alone — they're built on trust, on patience, on choosing each other every single day even when it's hard.",
  "And I choose you. Today. Tomorrow. In every version of my life. Always.",
  "I dream of the day I finally see you. The way my heart will race. The way the whole world will go quiet. That first hug — I'll hold you so tight that all the months and miles and tears will melt away. And I won't let go. Not for a long, long time.",
  "I promise you this — I will never leave. No matter how hard the distance gets, no matter how long the nights feel, no matter what life throws at us. I am yours. Completely, honestly, irreversibly yours.",
  "You are not just someone I love. You are the reason I believe in love at all.",
  "Wait for me. I'm coming.",
  "Forever yours,\nWith all my heart ❤️",
];

const LoveLetter = () => (
  <PageWrapper>
    <div className="px-6 py-16 max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center mb-10"
      >
        <span className="text-4xl mb-3 block">💌</span>
        <h2 className="font-script text-4xl text-primary glow-text">
          My Letter To You
        </h2>
      </motion.div>

      <div className="glass-card p-6 space-y-5">
        {paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ delay: 0.05 * i, duration: 0.5 }}
            className={`text-sm leading-relaxed whitespace-pre-line ${
              i === 0
                ? "font-script text-2xl text-accent"
                : i === paragraphs.length - 1
                ? "font-script text-lg text-primary pt-4"
                : "text-foreground/80 font-display italic"
            }`}
          >
            {p}
          </motion.p>
        ))}
      </div>

      <NextButton to="/games" label="Play With Me" />
    </div>
  </PageWrapper>
);

export default LoveLetter;
