'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useTheme } from './Providers';
import ProjectCard from './ProjectCard';
import ScrollReveal from './ScrollReveal';
import { projects } from '@/lib/projects';

const ease = [0.22, 1, 0.36, 1];
const SKILLS = [
  'User Research','Wireframing','Prototyping','Usability Testing',
  'Interaction Design','Information Architecture','Design Systems',
  'Figma','FigJam','Agile','Developer Handoff','Component Architecture',
  'Enterprise B2B','E-commerce','AI Interfaces',
];

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } } };
const line    = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease } } };

export default function HomeClient() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const heroBg         = isDark ? '#0C0B09' : '#F0EDE6';
  const gridColor      = isDark ? '#ffffff' : '#0F0E0B';
  const gridOpacity    = isDark ? 0.025 : 0.035;
  const decorText      = isDark ? 'rgba(255,255,255,0.025)' : 'rgba(15,14,11,0.04)';
  const headline1      = isDark ? 'rgba(255,255,255,0.9)'   : 'rgba(15,14,11,0.88)';
  const headline2      = isDark ? 'rgba(255,255,255,0.22)'  : 'rgba(15,14,11,0.2)';
  const badgeTextColor = isDark ? 'rgba(255,255,255,0.38)'  : 'rgba(15,14,11,0.45)';
  const subTextColor   = isDark ? 'rgba(255,255,255,0.38)'  : 'rgba(15,14,11,0.5)';
  const divColor       = isDark ? 'rgba(255,255,255,0.08)'  : 'rgba(15,14,11,0.1)';
  const aboutLinkColor = isDark ? 'rgba(255,255,255,0.38)'  : 'rgba(15,14,11,0.45)';
  const bottomColor    = isDark ? 'rgba(255,255,255,0.2)'   : 'rgba(15,14,11,0.25)';
  /* CTA button: white pill on dark bg, dark pill on light bg */
  const ctaBg          = isDark ? '#ffffff' : '#0F0E0B';
  const ctaColor       = isDark ? '#0C0B09' : '#F8F6F1';

  return (
    <>
      {/* ══ HERO ══ */}
      <section id="hero-section" style={{
        minHeight: '100svh', background: heroBg,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        position: 'relative', overflow: 'hidden',
        transition: 'background 0.5s cubic-bezier(0.22,1,0.36,1)',
      }}>
        {/* Grid */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          opacity: gridOpacity, transition: 'opacity 0.5s',
          backgroundImage:
            `repeating-linear-gradient(0deg,${gridColor} 0,${gridColor} 1px,transparent 1px,transparent 56px),` +
            `repeating-linear-gradient(90deg,${gridColor} 0,${gridColor} 1px,transparent 1px,transparent 56px)`,
        }} />

        {/* Decorative bg text */}
        <div style={{
          position: 'absolute', right: '-2vw', bottom: '-4vh',
          fontFamily: 'var(--font-cormorant)', fontWeight: 700,
          fontSize: 'clamp(180px,26vw,400px)', lineHeight: 0.8, letterSpacing: '-0.06em',
          color: decorText, userSelect: 'none', pointerEvents: 'none', transition: 'color 0.5s',
        }}>
          UX
        </div>

        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 40px', width: '100%', paddingTop: 'clamp(100px,14vh,140px)' }}>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.5, ease }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: 'clamp(40px,7vh,72px)' }}
          >
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4ADE80', animation: 'blink 2s ease-in-out infinite' }} />
            <span className="t-label" style={{ color: badgeTextColor, transition: 'color 0.5s' }}>
              Available for opportunities
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div variants={stagger} initial="hidden" animate="visible" style={{ marginBottom: 'clamp(40px,6vh,60px)' }}>
            {[
              { text: 'Designing', color: headline1, style: 'italic', weight: 400 },
              { text: 'for the',   color: headline2, style: 'normal',  weight: 300 },
              { text: 'gap.',      color: '#C25C3F', style: 'normal',  weight: 600 },
            ].map(({ text, color, style: fs, weight }) => (
              <div key={text} style={{ overflow: 'hidden' }}>
                <motion.div variants={line}>
                  <span className="t-super" style={{
                    fontFamily: 'var(--font-cormorant)', color,
                    display: 'block', fontStyle: fs, fontWeight: weight,
                    transition: 'color 0.5s',
                  }}>
                    {text}
                  </span>
                </motion.div>
              </div>
            ))}
          </motion.div>

          {/* Sub row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.0, ease }}
            style={{
              display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end',
              justifyContent: 'space-between', gap: '24px',
              borderTop: `1px solid ${divColor}`, paddingTop: '28px',
              transition: 'border-color 0.5s',
            }}
          >
            <p className="t-sm" style={{ color: subTextColor, maxWidth: '380px', lineHeight: 1.72, transition: 'color 0.5s' }}>
              The gap between how software works and how users expect it to work
              is where most products fail. I close that gap — through research,
              clear IA, and close collaboration with engineering teams.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              {/* Theme-aware CTA */}
              <Link href="/work" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: ctaBg, color: ctaColor,
                fontSize: '12px', fontWeight: 600, letterSpacing: '0.02em',
                padding: '11px 22px', borderRadius: '99px', textDecoration: 'none',
                transition: 'background 0.35s, color 0.35s, transform 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = '#C25C3F'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = ctaBg; e.currentTarget.style.color = ctaColor; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                Selected Work ↗
              </Link>
              <Link href="/about" className="t-xs link-hover" style={{
                color: aboutLinkColor, textDecoration: 'none', fontWeight: 600, transition: 'color 0.3s',
              }}>
                About me
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom right label — SCROLL removed */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.5 }}
          style={{
            maxWidth: '1320px', margin: '0 auto', padding: '0 40px',
            width: '100%', paddingBottom: '28px', display: 'flex', justifyContent: 'flex-end',
          }}
        >
          <span className="t-label" style={{ color: bottomColor, transition: 'color 0.5s' }}>
            Bengaluru · Embitel Technologies · 2026
          </span>
        </motion.div>
      </section>

      {/* ══ TICKER ══ */}
      <div style={{ borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)', padding: '14px 0', overflow: 'hidden', userSelect: 'none', transition: 'border-color 0.35s' }}>
        <div className="ticker-track">
          {[...SKILLS, ...SKILLS].map((s, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '14px', marginRight: '14px' }}>
              <span className="t-label" style={{ color: 'var(--muted)', whiteSpace: 'nowrap' }}>{s}</span>
              <span style={{ color: 'var(--rule)', fontSize: '12px' }}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ══ SELECTED WORK ══ */}
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: 'clamp(64px,8vw,112px) 40px' }}>
        <ScrollReveal>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 'clamp(32px,5vw,56px)' }}>
            <div>
              <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '10px' }}>Selected Work</p>
              <h2 className="t-display" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--ink)', fontStyle: 'italic', fontWeight: 400 }}>
                Case Studies
              </h2>
            </div>
            <Link href="/work" className="t-xs link-hover" style={{ color: 'var(--muted)', textDecoration: 'none', fontWeight: 600 }}>
              All projects →
            </Link>
          </div>
        </ScrollReveal>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </section>

      {/* ══ ABOUT STRIP ══ */}
      <section style={{ borderTop: '1px solid var(--rule)', transition: 'border-color 0.35s' }}>
        <div style={{
          maxWidth: '1320px', margin: '0 auto',
          padding: 'clamp(56px,7vw,96px) 40px',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))',
          gap: 'clamp(40px,5vw,80px)',
        }}>
          <ScrollReveal>
            <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '20px' }}>About</p>
            <h2 className="t-display" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--ink)', marginBottom: '20px', fontWeight: 500 }}>
              Designing with<br />
              <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>purpose</em> and clarity.
            </h2>
            <p className="t-body" style={{ color: 'var(--muted)', maxWidth: '420px', marginBottom: '28px' }}>
              UX Designer at Embitel Technologies, Bengaluru. I work on enterprise and
              e-commerce products — research-led, collaborative, focused on designs
              that actually ship and hold up after handoff.
            </p>
            <Link href="/about" className="btn-outline" style={{ width: 'fit-content' }}>
              More about me →
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <div style={{ paddingTop: '52px' }}>
              {[
                { label: 'Current role', value: 'UX Designer · Embitel Technologies' },
                { label: 'Experience',   value: '~2 years · B2B & E-commerce' },
                { label: 'Focus',        value: 'Enterprise · E-commerce · AI UI' },
                { label: 'Location',     value: 'Bengaluru · WFH from Davangere' },
              ].map(({ label, value }) => (
                <div key={label} style={{ borderTop: '1px solid var(--rule)', padding: '18px 0', transition: 'border-color 0.35s' }}>
                  <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '4px', opacity: 0.65 }}>{label}</p>
                  <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)', transition: 'color 0.35s' }}>{value}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══ CTA — always dark ══ */}
      <section style={{ background: '#0C0B09' }}>
        <div style={{
          maxWidth: '1320px', margin: '0 auto',
          padding: 'clamp(56px,8vw,112px) 40px',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '32px',
        }}>
          <ScrollReveal>
            <h2 className="t-hero" style={{ fontFamily: 'var(--font-cormorant)', color: '#fff', fontWeight: 500, fontSize: 'clamp(36px,5.5vw,80px)' }}>
              {"Let's"} work on<br />
              <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.28)' }}>something</em>{' '}useful.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="mailto:rajeshmm5321@gmail.com" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                border: '1px solid rgba(255,255,255,0.18)', color: '#fff',
                fontSize: '13px', fontWeight: 600, padding: '12px 24px', borderRadius: '99px',
                textDecoration: 'none', transition: 'background 0.3s, border-color 0.3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; }}
              >
                rajeshmm5321@gmail.com ↗
              </a>
              <Link href="/contact" className="t-xs" style={{
                color: 'rgba(255,255,255,0.28)', textDecoration: 'none', textAlign: 'center', fontWeight: 500, transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.28)'}
              >
                Or use the contact form
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
