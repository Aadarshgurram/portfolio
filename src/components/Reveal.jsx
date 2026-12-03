import { motion } from "framer-motion";

/** Scroll reveal: fades in and tips up slightly in 3D. Kept subtle on purpose. */
export default function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={`reveal ${className}`}
      style={{ transformPerspective: 1200 }}
      initial={{ opacity: 0, y: 32, rotateX: -8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
