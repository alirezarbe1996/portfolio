import type { Metadata } from "next";
import VideoLinks from "@/app/VideoLinks";
import Header from "@/app/Header";

export const metadata: Metadata = {
  title: "Alireza Rabiei — Full-Stack Developer",
  description:
    "Full-Stack Developer specializing in React, Next.js, TypeScript, and Laravel. Building clean, maintainable, production-grade applications.",
};

const skills = {
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "MUI", "Ant Design"],
  Backend: ["Laravel", "PHP", "Node.js"],
  Tooling: ["MySQL", "PostgreSQL", "Redis", "MongoDB"],
};

const principles = [
  { label: "Maintainable", desc: "Easy to change without breaking everything else." },
  { label: "Reusable", desc: "Built for the second use case, not just the first." },
  { label: "Documented", desc: "Future readers shouldn't reverse-engineer intent." },
  { label: "Scalable", desc: "Designed to grow, not just to work today." },
];

export default function Home() {
  return (
    <main className="root-main">
      <Header/>
      {/* Background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="content-wrapper">

        {/* ── HERO ── */}
        <section className="hero-section">
          <div className="hero-inner">
            <img
              src="https://avatars.githubusercontent.com/u/140876456?s=400&u=3232e0a226557a4d28c620d76a2fed114801e65b&v=4"
              alt="Alireza Rabiei"
              className="avatar"
            />
            <div className="hero-text">
              <p className="eyebrow">Full-Stack Developer</p>
              <h1 className="hero-name">Alireza Rabiei</h1>
              <p className="hero-bio">
                I build production-grade web applications at the intersection of
                React&nbsp;/&nbsp;Next.js and Laravel — with a genuine obsession for
                clean architecture and code that outlives the sprint it was written in.
              </p>
              <div className="hero-cta">
                <a href="mailto:alireza.rbe1996@gmail.com" className="btn-primary">
                  Get in touch
                </a>
                <a href="https://github.com/alirezarbe1996" target="_blank" rel="noreferrer" className="btn-ghost">
                  GitHub →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── VIDEO INTRO ── */}
        <section className="section">
          <div className="section-header">
            <p className="eyebrow">Introduction</p>
            <h2 className="section-title">Hear it from me directly</h2>
            <p className="section-sub">
              Three minutes — enough to decide whether we should talk.
            </p>
          </div>
          <div className="video-glass flex">
            <div className="aspect-video overflow-hidden rounded-2xl">
              <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/NZnZk3jvDdQ"
                  title="Alireza Rabiei Introduction"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
              />
            </div>
          </div>
          <div className="mt-8">
            <VideoLinks/>
          </div>
        </section>


        {/* ── SKILLS ── */}
        <section className="section">
          <div className="section-header">
            <p className="eyebrow">Tech Stack</p>
            <h2 className="section-title">Tools I work with</h2>
          </div>
          <div className="skills-grid">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="glass-card">
                <p className="skill-group-label">{group}</p>
                <div className="skill-chips">
                  {items.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── PRINCIPLES ── */}
        <section className="section">
          <div className="section-header">
            <p className="eyebrow">Philosophy</p>
            <h2 className="section-title">How I think about code</h2>
          </div>
          <div className="principles-grid">
            {principles.map(({ label, desc }) => (
              <div key={label} className="glass-card principle-card">
                <span className="principle-accent" />
                <p className="principle-label">{label}</p>
                <p className="principle-desc">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section className="section contact-section">
          <div className="glass-card contact-card">
            <p className="eyebrow">Open to work</p>
            <h2 className="section-title">Let's build something.</h2>
            <p className="section-sub contact-sub">
              I'm actively looking for Full-Stack, Frontend, or Laravel roles — remote preferred.
              If you're building something interesting, I'd love to hear about it.
            </p>
            <div className="contact-links">
              <a href="mailto:alireza.rbe1996@gmail.com" className="contact-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
                alireza.rbe1996@gmail.com
              </a>
              <a href="https://github.com/alirezarbe1996" target="_blank" rel="noreferrer" className="contact-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.461-1.11-1.461-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                github.com/alirezarbe1996
              </a>
              <a href="https://www.linkedin.com/in/alireza-rabiei/" target="_blank" rel="noreferrer" className="contact-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                linkedin.com/in/alireza-rabiei
              </a>
              <a href="https://t.me/obsessed" target="_blank" rel="noreferrer" className="contact-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                @obsessed
              </a>
            </div>
          </div>
        </section>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Alireza Rabiei. Built with Next.js &amp; Tailwind CSS.</p>
        </footer>

      </div>
    </main>
  );
}