import { portfolio } from "@/lib/data";
import ContactForm from "./ContactForm";
import { CopyEmail } from "./CopyEmail";

export default function Contact() {
  const { personal, social, resume } = portfolio;
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  return (
    <section className="container section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <h2 id="contact-title">Have an AI/ML internship or junior role in mind?</h2>
          <p>I’d be happy to walk you through my research agent, RAG platform, or computer-vision work.</p>
        </div>
        <div>
          <a className="email-link" href={social.email}>{personal.email}</a>
          <div className="copy-line"><CopyEmail email={personal.email} /></div>
          <div className="contact-links">
            <a id="github" href={social.github}>GitHub</a>
            <a href={social.linkedin}>LinkedIn</a>
            <a href={resume.pdfUrl}>Résumé (PDF)</a>
          </div>
        </div>
        {serviceId && templateId && publicKey && (
          <ContactForm config={{ serviceId, templateId, publicKey }} email={personal.email} />
        )}
      </div>
    </section>
  );
}
