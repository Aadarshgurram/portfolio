import {
  FaCode,
  FaBrain,
  FaLaptopCode,
  FaServer,
  FaCloud,
  FaTools,
  FaPhoneVolume,
  FaEnvelopeOpenText,
  FaRobot,
  FaHome,
  FaCloudSun,
  FaSmile,
  FaAward,
  FaBriefcase,
  FaProjectDiagram,
  FaCertificate,
} from "react-icons/fa";

/** Maps the icon names used in src/data/portfolio.js to real icons. */
const iconMap = {
  // skills
  code: FaCode,
  brain: FaBrain,
  frontend: FaLaptopCode,
  server: FaServer,
  cloud: FaCloud,
  tools: FaTools,
  // projects
  phone: FaPhoneVolume,
  mail: FaEnvelopeOpenText,
  robot: FaRobot,
  home: FaHome,
  weather: FaCloudSun,
  smile: FaSmile,
  // certifications
  ai: FaBrain,
  award: FaAward,
  internship: FaBriefcase,
  simulation: FaProjectDiagram,
};

export default function getIcon(name) {
  return iconMap[name] || FaCertificate;
}
