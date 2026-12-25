import { portfolio } from "@/lib/data";
import ContactForm from "./ContactForm";
import { CopyEmail } from "./CopyEmail";

export default function Contact() {
  const { personal, social, resume } = portfolio;
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const emailjs = serviceId && templateId && publicKey
    ? { serviceId, templateId, publicKey }
    : undefined;

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-panel">
          <span className="contact-kicker">05 / Contact</span>
          <h2 id="contact-title">Let&apos;s build something impactful<span>.</span></h2>
          <p>Open to AI/ML internships, research opportunities, and real-world problem solving.</p>
          <p className="reply-pill"><i /> Usually replies within 24 hours</p>
          <CopyEmail email={personal.email} />
          <div className="social-grid">
            <a className="social github" id="github" href={social.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="social linkedin" href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="social resume" href={resume.pdfUrl}>Résumé ↗</a>
            <a className="social mail" href={social.email}>Email ↗</a>
          </div>
        </div>
        <ContactForm emailjs={emailjs} email={personal.email} />
      </div>
    </section>
  );
}
