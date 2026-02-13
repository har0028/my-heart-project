import { ReactNode } from "react";
import { motion } from "framer-motion";
import bgImage from "@/assets/bg-romantic.jpg";

interface Props {
  children: ReactNode;
  className?: string;
  showBg?: boolean;
}

const PageWrapper = ({ children, className = "", showBg = true }: Props) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
    className={`min-h-screen w-full relative ${className}`}
  >
    {showBg && (
      <>
        <div
          className="fixed inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
        <div className="fixed inset-0 bg-background/75 backdrop-blur-sm" />
      </>
    )}
    <div className="relative z-10 min-h-screen">{children}</div>
  </motion.div>
);

export default PageWrapper;
