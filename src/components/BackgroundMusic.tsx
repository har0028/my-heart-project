import { useState, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

const BackgroundMusic = () => {
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggle = () => {
    if (audioRef.current) {
      if (muted) {
        audioRef.current.play().catch(() => {});
        audioRef.current.muted = false;
      } else {
        audioRef.current.muted = true;
      }
    }
    setMuted(!muted);
  };

  return (
    <>
      <audio ref={audioRef} loop muted>
        {/* Add your romantic instrumental MP3 to public/music.mp3 */}
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>
      <button
        onClick={toggle}
        className="fixed top-4 right-4 z-[60] p-3 rounded-full glass-card text-foreground transition-transform active:scale-90"
        aria-label={muted ? "Unmute music" : "Mute music"}
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
    </>
  );
};

export default BackgroundMusic;
