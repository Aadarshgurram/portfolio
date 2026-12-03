import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import { certifications } from "../data/portfolio";
import PdfPreview from "./PdfPreview";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const INITIAL_COUNT = 9;

// link to open: an explicit `url`, otherwise the PDF in /public/certificates
const getLink = (c) => c.url || (c.file ? `/certificates/${encodeURI(c.file)}` : "");

function CertModal({ cert, onClose }) {
  const link = getLink(cert);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal modal-cert"
        role="dialog"
        aria-modal="true"
        aria-label={cert.title}
        initial={{ opacity: 0, rotateX: -24, y: 30 }}
        animate={{ opacity: 1, rotateX: 0, y: 0 }}
        exit={{ opacity: 0, rotateX: 18, y: 20 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1200 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close">
          <FaTimes />
        </button>

        <span className="cert-category">{cert.category}</span>
        <h3>{cert.title}</h3>
        <p className="modal-issuer">
          {cert.issuer}
          {cert.date && ` · ${cert.date}`}
        </p>

        {cert.file && (
          <div className="modal-preview">
            <PdfPreview src={`/certificates/${cert.file}`} width={900} />
          </div>
        )}

        <div className="modal-actions">
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              View Certificate ↗
            </a>
          ) : (
            <button className="btn btn-primary" disabled>
              Certificate not added yet
            </button>
          )}
          {cert.verifyUrl && (
            <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Verify online ↗
            </a>
          )}
          <button className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default function Certifications() {
  const [selected, setSelected] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const list = showAll ? certifications : certifications.slice(0, INITIAL_COUNT);

  return (
    <section id="certifications" className="section section-alt">
      <div className="container">
        <SectionHeading number="04" title="Certifications" />

        <div className="grid grid-3">
          {list.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 0.08}>
              <div
                className="card cert-card"
                role="button"
                tabIndex={0}
                aria-label={`${c.title} – ${c.issuer}`}
                onClick={() => setSelected(c)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(c);
                  }
                }}
              >
                <div className="cert-preview">
                  {c.file ? <PdfPreview src={`/certificates/${c.file}`} width={420} /> : <div className="cert-preview-empty" />}
                  <div className={`cert-preview-name ${c.file ? "" : "empty"}`}>
                    <span>{c.title}</span>
                  </div>
                </div>

                <div className="cert-body">
                  <span className="cert-category">
                    {c.category}
                    {c.date && ` · ${c.date}`}
                  </span>
                  <p className="cert-issuer">{c.issuer}</p>
                  <span className="cert-cta">View certificate ↗</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {certifications.length > INITIAL_COUNT && (
          <div className="show-more">
            <button className="btn btn-ghost" onClick={() => setShowAll((s) => !s)}>
              {showAll ? "Show fewer" : `Show all ${certifications.length} certificates`}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && <CertModal key={selected.id} cert={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
