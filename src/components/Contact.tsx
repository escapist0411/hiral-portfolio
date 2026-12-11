import { Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="site-width">
        <div className="contact-grid">
          <div>
            <p className="section-label technical">Contact</p>
            <h2 id="contact-title" tabIndex={-1}>Let’s<br /><em>connect.</em></h2>
            <div className="contact-actions flex flex-wrap gap-3">
              <a className="button button-primary" href={`mailto:${profile.email}`}>
                <Mail size={16} aria-hidden="true" /> Send an email
              </a>
              <CopyEmail email={profile.email} />
            </div>
          </div>
          <address className="contact-details">
            <dl>
              <div>
                <dt className="technical">Email</dt>
                <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
              </div>
              <div>
                <dt className="technical">Phone</dt>
                <dd><a href={`tel:${profile.telephone}`}>{profile.phone}</a></dd>
              </div>
              <div>
                <dt className="technical">Location</dt>
                <dd>{profile.location}</dd>
              </div>
            </dl>
          </address>
        </div>
        <footer className="contact-footer">
          <span>{profile.name}</span>
          <a href="#home">Back to top</a>
        </footer>
      </div>
    </section>
  );
}
