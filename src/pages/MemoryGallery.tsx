import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "@/components/PageWrapper";
import NextButton from "@/components/NextButton";

const memories = [
  { caption: "My favourite smile 💛", rotate: "-3deg", gradient: "from-pink-900/40 to-rose-800/40", image: "/m1.jpeg" },
  { caption: "The moment I fell again 🌹", rotate: "2deg", gradient: "from-amber-900/40 to-orange-800/40", image: "/m2.jpeg" },
  { caption: "Your cutest selfie 🥰", rotate: "-1deg", gradient: "from-purple-900/40 to-pink-800/40", image: "/m3.jpeg" },
  { caption: "Us being us 💕", rotate: "3deg", gradient: "from-rose-900/40 to-red-800/40", image: "/m6.jpeg" },
  { caption: "Late night screenshot 🌙", rotate: "-2deg", gradient: "from-blue-900/40 to-indigo-800/40", image: "/m5.jpeg" },
  { caption: "Forever in my heart ❤️", rotate: "1deg", gradient: "from-red-900/40 to-pink-800/40", image: "/m4.jpeg" },
];

const MemoryGallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <PageWrapper>
      <div className="px-6 py-16 max-w-md mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-script text-4xl text-primary glow-text text-center mb-10"
        >
          Our Memories
        </motion.h2>

        {/* GRID */}
        <div className="grid grid-cols-2 gap-4">
          {memories.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelected(i)}
              className="polaroid cursor-pointer overflow-hidden"
              style={{ ["--rotate" as string]: m.rotate }}
            >
              <div className="aspect-square rounded-sm overflow-hidden">
                <img
                  src={m.image}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-background text-xs font-script text-center mt-2 px-1">
                {m.caption}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-xs mt-6 font-display italic">
          I love u baby💕
        </p>

        {/* LIGHTBOX */}
        <AnimatePresence>
          {selected !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md p-8"
            >
              <motion.div
                initial={{ scale: 0.5, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0.5, rotate: 10, opacity: 0 }}
                className="polaroid max-w-[280px] w-full overflow-hidden"
              >
                <div className="aspect-square rounded-sm overflow-hidden">
                  <img
                    src={memories[selected].image}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-background text-sm font-script text-center mt-3">
                  {memories[selected].caption}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <NextButton to="/love-letter" label="Read My Letter" />
      </div>
    </PageWrapper>
  );
};

export default MemoryGallery;
