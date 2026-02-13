import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface Props {
  to: string;
  label?: string;
}

const NextButton = ({ to, label = "Continue" }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="flex justify-center py-12"
  >
    <Link
      to={to}
      className="px-8 py-3 rounded-full glass-card font-script text-xl text-primary border border-primary/20 hover:bg-primary/10 active:scale-95 transition-all"
    >
      {label} →
    </Link>
  </motion.div>
);

export default NextButton;
