import { motion } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import NextButton from "@/components/NextButton";

const dreams = [
  { emoji: "✈️", title: "Our First Trip", text: "Exploring a new city, hand in hand, getting lost in streets we've never seen — but feeling completely found." },
  { emoji: "🤝", title: "Holding Hands", text: "Walking together in public for the first time. Fingers intertwined. No screen between us. Just warmth." },
  { emoji: "🎬", title: "Movie Nights", text: "Cuddled on the couch, sharing a blanket, arguing about what to watch — and loving every second." },
  { emoji: "☕", title: "Morning Coffee", text: "Waking up in the same timezone. Making you tea. Seeing your sleepy face in person, not on a screen." },
  { emoji: "🏠", title: "Our Own Home", text: "A little place that's ours. Messy kitchen, fairy lights, your things mixed with mine. Our safe place." },
  { emoji: "💒", title: "The Wedding", text: "You in white. Me in tears. Promising forever in front of everyone — but meaning it just for you." },
  { emoji: "👶", title: "Little Versions of Us", text: "Tiny hands, big eyes. A family built on the love we fought so hard to protect." },
  { emoji: "👴", title: "Growing Old Together", text: "Grey hair, wrinkled hands, still holding on. Still laughing at inside jokes. Still choosing you." },
];

const FutureDreams = () => (
  <PageWrapper>
    <div className="px-6 py-16 max-w-md mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-4xl text-primary glow-text text-center mb-4"
      >
        Our Future ✨
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-muted-foreground text-xs mb-10 font-display italic"
      >
        Everything I dream of, with you
      </motion.p>

      <div className="space-y-6">
        {dreams.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-5 flex gap-4 items-start"
          >
            <span className="text-3xl flex-shrink-0 mt-1">{d.emoji}</span>
            <div>
              <h3 className="font-script text-lg text-accent mb-1">{d.title}</h3>
              <p className="text-foreground/70 text-sm font-display italic leading-relaxed">
                {d.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <NextButton to="/reasons" label="Why I Love You" />
    </div>
  </PageWrapper>
);

export default FutureDreams;
