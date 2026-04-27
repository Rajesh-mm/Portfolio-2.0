'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';

const ease = [0.22, 1, 0.36, 1];

const principles = [
  { n: '01', title: 'Start by understanding the problem', body: 'I spend time in discovery before touching a design tool — talking to users, reviewing existing patterns, and identifying where things break. Assumptions lead to rework.' },
  { n: '02', title: 'Clarity before aesthetics',          body: 'A design that looks good but confuses people is not a good design. I focus on structure, hierarchy, and information flow first — then refine the visual layer.' },
  { n: '03', title: 'Work closely with engineering',      body: 'Design does not end at handoff. I work with developers throughout the build, maintain clear documentation, and check implementation against specs.' },
  { n: '04', title: 'Iterate based on feedback',          body: 'Usability feedback — from testing, team reviews, or post-launch behaviour — always shapes the next version. No design is final on the first pass.' },
];

export default function AboutClient() {
  return (
    <>
      {/* Header */}
      <section style={{ paddingTop: 'clamp(100px, 12vh, 140px)', paddingBottom: '40px', maxWidth: '1320px', margin: '0 auto', padding: 'clamp(100px, 12vh, 140px) 40px 40px' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease }}>
          <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '16px' }}>About</p>
          <h1 className="t-display" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--ink)', fontWeight: 500, marginBottom: '20px' }}>
            Rajesh M Mysoremath
          </h1>
          <p className="t-body" style={{ color: 'var(--muted)', maxWidth: '520px', lineHeight: 1.78 }}>
            UX Designer at Embitel Technologies, Bengaluru. I design for enterprise and
            e-commerce products — through research, clear information architecture, and
            close collaboration with the teams who build what I design.
          </p>
        </motion.div>
      </section>

      {/* Bio + Meta */}
      <section style={{ borderTop: '1px solid var(--rule)', transition: 'border-color 0.35s' }}>
        <div style={{
          maxWidth: '1320px', margin: '0 auto',
          padding: 'clamp(48px,6vw,80px) 40px',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'clamp(40px,5vw,80px)',
        }}>
          <ScrollReveal>
            <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(22px, 2.8vw, 34px)', fontWeight: 500, letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: '18px' }}>Background</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="t-body">
              <p style={{ color: 'var(--muted)' }}>I studied Computer Science and Engineering at PES University (2020–2024), which gave me a solid understanding of how software is built — something I rely on every time I sit with an engineering team.</p>
              <p style={{ color: 'var(--muted)' }}>I joined Embitel Technologies as a UI/UX intern in mid-2024, working on internal enterprise tools and a multi-store loyalty platform. In January 2025 I moved into a full-time UX Designer role, focusing on end-to-end design for enterprise and e-commerce products.</p>
              <p style={{ color: 'var(--muted)' }}>{"Outside of product work, I'm interested in how AI is changing the shape of support and workflow tools — and what it means for UX when the system adapts to the user rather than the other way around."}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div style={{ paddingTop: '52px' }}>
              {[
                { label: 'Current role', value: 'UX Designer' },
                { label: 'Company',      value: 'Embitel Technologies' },
                { label: 'Location',     value: 'Bengaluru · WFH from Davangere' },
                { label: 'Experience',   value: '~2 years' },
                { label: 'Education',    value: 'B.Tech CSE · PES University · 2024' },
                { label: 'Availability', value: 'Open to new opportunities' },
              ].map(({ label, value }) => (
                <div key={label} style={{ borderTop: '1px solid var(--rule)', padding: '16px 0', transition: 'border-color 0.35s' }}>
                  <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '4px', opacity: 0.65 }}>{label}</p>
                  <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)' }}>{value}</p>
                </div>
              ))}
              <div style={{ paddingTop: '20px' }}>
                <Link href="/resume" className="btn-solid">View Résumé ↗</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Principles */}
      <section style={{ borderTop: '1px solid var(--rule)', background: 'var(--sheet)', transition: 'background 0.35s, border-color 0.35s' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: 'clamp(48px,6vw,80px) 40px' }}>
          <ScrollReveal>
            <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '10px' }}>How I work</p>
            <h2 className="t-display" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--ink)', fontStyle: 'italic', fontWeight: 400, marginBottom: '40px' }}>Design principles</h2>
          </ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
            {principles.map(({ n, title, body }, i) => (
              <ScrollReveal key={n} delay={i * 0.07}>
                <div style={{ background: 'var(--bg)', border: '1px solid var(--rule)', borderRadius: '14px', padding: '24px', height: '100%', transition: 'background 0.35s, border-color 0.35s' }}>
                  <span className="t-label" style={{ color: 'var(--muted)', opacity: 0.55, display: 'block', marginBottom: '10px' }}>{n}</span>
                  <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '10px' }}>{title}</p>
                  <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.65 }}>{body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section style={{ borderTop: '1px solid var(--rule)', transition: 'border-color 0.35s' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: 'clamp(48px,6vw,80px) 40px' }}>
          <ScrollReveal>
            <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '10px' }}>Capabilities</p>
            <h2 className="t-display" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--ink)', fontWeight: 500, marginBottom: '40px' }}>Skills & Tools</h2>
          </ScrollReveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0' }}>
            {[
              { cat: 'UX & Research',    items: ['User Research','Wireframing','Prototyping','Usability Testing','Interaction Design','Information Architecture','Design Documentation'] },
              { cat: 'Design & Systems', items: ['High-Fidelity UI','Component Architecture','Style Guidelines','Pattern Libraries','Figma','FigJam'] },
              { cat: 'Collaboration',    items: ['Agile','Jira','Developer Handoff','Cross-Functional Teamwork','QA Collaboration'] },
              { cat: 'Additional',       items: ['HTML','CSS','JavaScript (basics)','Firebase','MySQL','MongoDB'] },
            ].map(({ cat, items }, i) => (
              <ScrollReveal key={cat} delay={i * 0.06}>
                <div style={{ borderTop: '1px solid var(--rule)', padding: '28px 0', paddingRight: '32px', transition: 'border-color 0.35s' }}>
                  <p className="t-label" style={{ color: 'var(--muted)', opacity: 0.7, marginBottom: '14px' }}>{cat}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {items.map(s => <span key={s} className="chip">{s}</span>)}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ borderTop: '1px solid var(--rule)', transition: 'border-color 0.35s' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '40px 40px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
          <ScrollReveal>
            <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(20px, 3vw, 34px)', fontWeight: 500, letterSpacing: '-0.022em', color: 'var(--ink)' }}>
              Interested in working together?
            </h3>
          </ScrollReveal>
          <ScrollReveal delay={0.07}>
            <Link href="/contact" className="btn-solid">Get in touch ↗</Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
