import { MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import Portrait from "./Portrait";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="site-width hero-inner">
        <div className="hero-topline technical" data-intro-detail>
          <span>{profile.title}</span>
          <span className="hero-location"><MapPin size={14} aria-hidden="true" /> {profile.location}</span>
        </div>
        <h1 id="hero-title" className="hero-title" tabIndex={-1} aria-label={`Portfolio of ${profile.name}`}>
          PORTFOLIO
        </h1>
        <div className="hero-body">
          <div className="hero-identity">
            <p className="identity-name technical" data-intro-detail>{profile.name}</p>
            <p className="identity-title" data-intro-detail>
              Human Resources
              <em>&amp; Corporate<br className="hero-title-break" /> Operations</em>
            </p>
            <a className="button button-outline" href="#experience" data-intro-detail>View experience</a>
          </div>
          <Portrait />
        </div>
      </div>
    </section>
  );
}
