import { motion } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import NextButton from "@/components/NextButton";

const lines = [
  { text: "Even though you're far away...", delay: 0 },
  { text: "I feel you with me every moment.", delay: 0.3 },
  { text: "In every sunset I watch alone,\nyou are the colour I'm searching for.", delay: 0.6 },
  { text: "One day, I'll be at that airport.", delay: 1 },
  { text: "I'll see you from far away,\nand my heart will forget how to beat.", delay: 1.3 },
  { text: "I'll run. You'll run.", delay: 1.7 },
  { text: "And when we finally hold each other...", delay: 2 },
  { text: "The whole world will go silent.", delay: 2.4 },
  { text: "Tears. Laughter. Trembling hands.", delay: 2.7 },
  { text: "I'll hold you so tight\nthat even time won't dare to move.", delay: 3 },
  { text: "And I'll whisper...", delay: 3.4 },
  { text: '"I\'m never letting go."', delay: 3.7 },
];

const LongDistance = () => (
  <PageWrapper>
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-16 text-center max-w-md mx-auto">
      <motion.span
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring" }}
        className="text-5xl mb-8"
      >
        🌙
      </motion.span>

      <div className="space-y-6">
        {lines.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * i, duration: 0.6 }}
            className={`whitespace-pre-line leading-relaxed ${
              i === lines.length - 1
                ? "font-script text-2xl text-primary glow-text"
                : i >= lines.length - 3
                ? "font-display italic text-foreground/90 text-base"
                : "font-display italic text-foreground/70 text-sm"
            }`}
          >
            {line.text}
          </motion.p>
        ))}
      </div>

      <NextButton to="/future-dreams" label="Our Future" />
    </div>
  </PageWrapper>
);

export default LongDistance;
