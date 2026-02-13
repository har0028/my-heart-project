import { useMemo } from "react";

const EMOJIS = ["❤️", "💕", "💗", "🌹", "✨", "💖", "🌸", "💝"];

const FloatingHearts = () => {
  const hearts = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        emoji: EMOJIS[i % EMOJIS.length],
        left: `${(i * 5.5 + Math.random() * 3) % 100}%`,
        delay: `${i * 0.7}s`,
        duration: `${7 + (i % 5) * 2}s`,
        size: `${0.7 + (i % 4) * 0.3}rem`,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute bottom-0 animate-float-up"
          style={{
            left: h.left,
            animationDelay: h.delay,
            ["--duration" as string]: h.duration,
            fontSize: h.size,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
};

export default FloatingHearts;
