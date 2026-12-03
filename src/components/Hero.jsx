import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import { personal } from "../data/portfolio";
import useTilt from "../hooks/useTilt";
import ProfilePhoto from "./ProfilePhoto";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const { ref, onMouseMove, onMouseLeave } = useTilt(6);
  const { github, linkedin, instagram } = personal.socials;

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
          <motion.p className="hero-hello" variants={item}>
            Hi, I'm
          </motion.p>

          <motion.h1 variants={item}>{personal.name}</motion.h1>

          <motion.p className="hero-role" variants={item}>
            {personal.role}
          </motion.p>

          <motion.p className="hero-lead" variants={item}>
            {personal.intro}
          </motion.p>

          <motion.div className="hero-cta" variants={item}>
            <a href="#projects" className="btn btn-primary">
              View my projects
            </a>
            <a href={personal.resume} className="btn btn-ghost" download>
              <FaDownload /> Resume
            </a>
          </motion.div>

          <motion.p className="hero-links" variants={item}>
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              Instagram ↗
            </a>
          </motion.p>
        </motion.div>

        <motion.div
          className="hero-photo-wrap"
          initial={{ opacity: 0, rotateY: 18 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          style={{ transformPerspective: 1100 }}
        >
          <div className="hero-3d" ref={ref} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
            <div className="hero-photo-frame" />
            <div className="hero-photo">
              <ProfilePhoto />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
