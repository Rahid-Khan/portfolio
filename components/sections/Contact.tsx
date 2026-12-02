import { portfolio } from "@/lib/data";
import ContactForm from "./ContactForm";

export default function Contact() {
  const { personal, social, resume } = portfolio;
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  return (
    <section className="container section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p>For AI/ML engineering roles or questions about a project, email me directly.</p>
          <a className="email-link" href={social.email}>{personal.email}</a>
        </div>
        <div className="contact-links" aria-label="Profiles and résumé">
          <a id="github" href={social.github}>GitHub</a>
          <a href={social.linkedin}>LinkedIn</a>
          <a href={resume.pdfUrl}>View résumé (PDF)</a>
        </div>
        {serviceId && templateId && publicKey && (
          <ContactForm config={{ serviceId, templateId, publicKey }} email={personal.email} />
        )}
      </div>
    </section>
  );
}
