import { useState } from "react";
import { FaPaperPlane, FaWhatsapp } from "react-icons/fa";
import { personal } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

// Free key from https://web3forms.com (sign up with the Gmail that should receive messages)
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const emptyForm = { name: "", email: "", message: "" };

const details = [
  { label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { label: "Phone / WhatsApp", value: personal.phone, href: `https://wa.me/${personal.whatsapp}` },
  { label: "Location", value: personal.location },
];

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [botcheck, setBotcheck] = useState(false); // honeypot
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const isValid = form.name.trim() && /\S+@\S+\.\S+/.test(form.email) && form.message.trim();

  const requireValid = () => {
    if (isValid) return true;
    setStatus({ type: "error", msg: "Please fill in your name, a valid email and a message." });
    return false;
  };

  /* ---- Send to Gmail ---- */
  const sendEmail = async (e) => {
    e.preventDefault();
    if (botcheck || !requireValid()) return;

    // No key configured yet -> open a pre-filled Gmail compose window instead
    if (!WEB3FORMS_KEY) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}&su=${subject}&body=${body}`,
        "_blank",
        "noopener,noreferrer"
      );
      setStatus({ type: "info", msg: "Opened Gmail with your message. Press send there to deliver it." });
      return;
    }

    setStatus({ type: "sending", msg: "Sending…" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio message from ${form.name}`,
          from_name: "Portfolio Contact Form",
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Request failed");
      setStatus({ type: "success", msg: "Thanks, your message was sent. I'll get back to you soon." });
      setForm(emptyForm);
    } catch {
      setStatus({
        type: "error",
        msg: `Couldn't send right now. Please email me directly at ${personal.email}.`,
      });
    }
  };

  /* ---- Send on WhatsApp ---- */
  const sendWhatsApp = () => {
    if (botcheck || !requireValid()) return;
    const text = `Hi Aadarsh, I'm ${form.name} (${form.email}).\n\n${form.message}`;
    window.open(`https://wa.me/${personal.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setStatus({ type: "info", msg: "Opened WhatsApp with your message. Press send there to deliver it." });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading number="05" title="Contact" />

        <div className="contact-grid">
          <Reveal className="contact-side">
            <p className="contact-intro">
              Got a role, an internship or a project in mind? Send me a message and I'll get back to you.
            </p>
            <div className="contact-list">
              {details.map((d) => (
                <div key={d.label} className="card contact-item">
                  <span className="contact-label">{d.label}</span>
                  {d.href ? (
                    <a href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                      {d.value}
                    </a>
                  ) : (
                    <span>{d.value}</span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="card contact-form" onSubmit={sendEmail} noValidate>
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input name="name" value={form.name} onChange={update} placeholder="Your name" autoComplete="name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={update}
                  placeholder="Write your message here"
                  required
                />
              </label>

              {/* honeypot – hidden from humans */}
              <input
                type="checkbox"
                tabIndex={-1}
                autoComplete="off"
                className="hp"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
              />

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={status.type === "sending"}>
                  <FaPaperPlane /> {status.type === "sending" ? "Sending…" : "Send to Email"}
                </button>
                <button type="button" className="btn btn-whatsapp" onClick={sendWhatsApp}>
                  <FaWhatsapp /> Send on WhatsApp
                </button>
              </div>

              {status.msg && (
                <p className={`form-status ${status.type}`} role="status">
                  {status.msg}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
