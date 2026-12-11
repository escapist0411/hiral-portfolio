import { GraduationCap, Minus, Plus } from "lucide-react";
import { certifications, education, experience, expertise, languages, profile, tools } from "@/data/portfolio";

function SectionHeading({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <header className="section-heading">
      <p className="section-label technical">{label}</p>
      <h2 id={id} tabIndex={-1}>{children}</h2>
    </header>
  );
}

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="site-width section-grid">
        <SectionHeading id="about-title" label="About">
          About <em>me.</em>
        </SectionHeading>
        <div>
          <p className="about-lede">I’m Hiral Waghela, an MBA graduate in Human Resource Management based in {profile.location}.</p>
          <p className="body-copy mt-5">
            My HR experience includes coordinating recruitment and interviews, maintaining employee documentation,
            and supporting day-to-day HR administration. In real estate, I managed client relationships and
            coordinated property visits and sales follow-ups. My roles in construction and salon management
            gave me experience in billing, records, staff supervision, and day-to-day operations.
          </p>
          <dl className="about-facts grid gap-5">
            <div>
              <dt className="technical">Tools</dt>
              <dd>{tools.join(" · ")}</dd>
            </div>
            <div>
              <dt className="technical">Languages</dt>
              <dd>{languages.join(" · ")}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className="section section-toned" aria-labelledby="expertise-title">
      <div className="site-width section-grid">
        <SectionHeading id="expertise-title" label="Expertise">
          Core <em>expertise.</em>
        </SectionHeading>
        <div className="expertise-list">
          {expertise.map(({ title, details }, index) => (
            <details key={title} name="expertise" open={index === 0}>
              <summary>
                <span className="row-index technical">{String(index + 1).padStart(2, "0")}</span>
                <span>{title}</span>
                <span className="row-icon" aria-hidden="true"><Plus size={18} /><Minus size={18} /></span>
              </summary>
              <ul className="expertise-details">
                {details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="site-width section-grid">
        <SectionHeading id="experience-title" label="Experience">
          Professional <em>experience.</em>
        </SectionHeading>
        <ol className="experience-list">
          {experience.map(({ title, role, duration, description }, index) => (
            <li key={title}>
              <span className="row-index technical" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="experience-content">
                <div className="experience-title">
                  <h3>{title}</h3>
                  <span className="duration technical">{duration}</span>
                </div>
                {role && <p className="experience-role">{role}</p>}
                <p className="body-copy">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="section section-toned" aria-labelledby="education-title">
      <div className="site-width section-grid">
        <SectionHeading id="education-title" label="Education">
          Academic <em>background.</em>
        </SectionHeading>
        <div className="education-content">
          <article className="degree-feature">
            <GraduationCap size={26} strokeWidth={1.4} aria-hidden="true" />
            <h3>MBA <em>Human Resource Management</em></h3>
            <p>Completed <time dateTime="2026-11">November 2026</time></p>
          </article>
          <ul className="education-list">
            {education.map(({ title, institution, year, result }) => (
              <li key={title}>
                <div>
                  <h3>{title}</h3>
                  {institution && <p>{institution}</p>}
                </div>
                <p className="education-result"><time dateTime={year}>{year}</time> <span aria-hidden="true">·</span> <strong>{result}</strong></p>
              </li>
            ))}
          </ul>
          <p className="certifications"><span className="technical">Certifications</span> {certifications.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
