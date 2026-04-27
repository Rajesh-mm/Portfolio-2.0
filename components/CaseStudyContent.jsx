'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ProjectThumbnail from './ProjectThumbnail';
import ScrollReveal from './ScrollReveal';
import { projects } from '@/lib/projects';

const ease = [0.22, 1, 0.36, 1];

export default function CaseStudyContent({ project }) {
  const idx  = projects.findIndex(p => p.id === project.id);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <>
      {/* ── Dark Hero ── */}
      <section style={{
        background: project.colorBg,
        paddingTop: '96px', paddingBottom: '48px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Grid texture */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.03,
          backgroundImage:
            'repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 52px),' +
            'repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 52px)',
        }} />

        <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 40px', position: 'relative' }}>

          {/* Back */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.42, ease }}
          >
            <Link href="/work" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              fontSize: '12px', color: 'rgba(255,255,255,0.42)',
              textDecoration: 'none', marginBottom: '32px',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.42)'}
            >
              ← All Work
            </Link>
          </motion.div>

          {/* Category */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.07, ease }}
            className="t-label"
            style={{ color: project.colorAccent, marginBottom: '14px' }}
          >
            {project.category}
          </motion.p>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.12, ease }}
            className="t-hero"
            style={{
              fontFamily: 'var(--font-cormorant)',
              color: '#fff', marginBottom: '10px',
              fontWeight: 600,
            }}
          >
            {project.title}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease }}
            className="t-sm"
            style={{ color: 'rgba(255,255,255,0.45)', maxWidth: '520px', marginBottom: '36px' }}
          >
            {project.tagline}
          </motion.p>

          {/* Meta */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.25, ease }}
            style={{
              display: 'flex', flexWrap: 'wrap', gap: '32px',
              borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px',
            }}
          >
            {[
              { label: 'Role',     value: project.role },
              { label: 'Company',  value: project.company },
              { label: 'Timeline', value: project.timeline },
              { label: 'Team',     value: project.team },
              { label: 'Tools',    value: project.tools.join(' · ') },
              { label: 'Status',   value: project.status },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="t-label" style={{ color: 'rgba(255,255,255,0.3)', marginBottom: '4px' }}>{label}</p>
                <p className="t-xs" style={{ color: 'rgba(255,255,255,0.75)', fontWeight: 600 }}>{value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Thumbnail ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease }}
        style={{ maxWidth: '1320px', margin: '0 auto', padding: '40px 40px 0' }}
      >
        <div style={{
          borderRadius: '16px', overflow: 'hidden',
          border: '1px solid var(--rule)',
          aspectRatio: '16/7',
          transition: 'border-color 0.35s',
        }}>
          <ProjectThumbnail projectId={project.id} />
        </div>
      </motion.div>

      {/* ── Body ── */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '48px 40px 80px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'clamp(140px, 15%, 180px) 1fr',
          gap: '60px',
        }}
          className="cs-grid">

          {/* TOC */}
          <aside style={{ display: 'block' }}>
            <nav style={{
              position: 'sticky', top: '88px',
              display: 'flex', flexDirection: 'column', gap: '2px',
            }}>
              {['Overview','Context','Pain Points','Decisions','Process','Outcome'].map(s => (
                <a key={s} href={`#cs-${s.toLowerCase().replace(/ /g,'')}`}
                  className="t-xs link-hover"
                  style={{
                    color: 'var(--muted)', textDecoration: 'none',
                    padding: '6px 0', transition: 'color 0.2s',
                  }}>
                  {s}
                </a>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '52px' }}>

            <ScrollReveal><CsSection id="csoverview" label="Overview" heading="What this project was">
              <p className="t-body" style={{ color: 'var(--muted)' }}>{project.overview}</p>
            </CsSection></ScrollReveal>

            <ScrollReveal><CsSection id="cscontext" label="Context" heading={project.context.split('.')[0] + '.'}>
              <p className="t-body" style={{ color: 'var(--muted)' }}>{project.context}</p>
            </CsSection></ScrollReveal>

            {project.personas && (
              <ScrollReveal>
                <CsSection id="cspersonas" label="Users" heading="Who I was designing for">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    {project.personas.map(({ name, need, frustration }) => (
                      <div key={name} style={{
                        border: '1px solid var(--rule)', borderRadius: '12px',
                        padding: '18px', background: 'var(--sheet)',
                        transition: 'background 0.35s, border-color 0.35s',
                      }}>
                        <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '8px' }}>{name}</p>
                        <p className="t-xs" style={{ color: 'var(--muted)', marginBottom: '4px' }}>
                          <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Need: </strong>{need}
                        </p>
                        <p className="t-xs" style={{ color: 'var(--muted)' }}>
                          <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Frustration: </strong>{frustration}
                        </p>
                      </div>
                    ))}
                  </div>
                </CsSection>
              </ScrollReveal>
            )}

            <ScrollReveal><CsSection id="cspainpoints" label="Pain Points" heading="Where users were losing time">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {project.painPoints.map(({ title, body }, i) => (
                  <div key={title} style={{
                    border: '1px solid var(--rule)', borderRadius: '12px',
                    padding: '18px', background: 'var(--bg)',
                    transition: 'background 0.35s, border-color 0.35s',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '8px' }}>
                      <span className="t-label" style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '1px' }}>0{i+1}</span>
                      <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)' }}>{title}</p>
                    </div>
                    <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.65, paddingLeft: '24px' }}>{body}</p>
                  </div>
                ))}
              </div>
            </CsSection></ScrollReveal>

            <ScrollReveal><CsSection id="csdecisions" label="Design Decisions" heading="What I decided, and why">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {project.decisions.map(({ decision, rationale }) => (
                  <div key={decision} style={{
                    display: 'grid', gridTemplateColumns: '200px 1fr', gap: '20px',
                    borderBottom: '1px solid var(--rule)', paddingBottom: '18px', marginBottom: '18px',
                  }}>
                    <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)', lineHeight: 1.4 }}>{decision}</p>
                    <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{rationale}</p>
                  </div>
                ))}
              </div>
            </CsSection></ScrollReveal>

            <ScrollReveal><CsSection id="csprocess" label="Process" heading="How I worked through it">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '20px' }}>
                {project.process.map(({ step, label, detail }) => (
                  <div key={step} style={{
                    border: '1px solid var(--rule)', borderRadius: '10px',
                    padding: '16px', background: 'var(--sheet)',
                    transition: 'background 0.35s, border-color 0.35s',
                  }}>
                    <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '6px' }}>{step}</p>
                    <p className="t-sm" style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '6px' }}>{label}</p>
                    <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.55 }}>{detail}</p>
                  </div>
                ))}
              </div>
              {/* Final UI preview */}
              <div style={{
                borderRadius: '12px', overflow: 'hidden',
                border: '1px solid var(--rule)', aspectRatio: '16/7',
                marginTop: '20px',
                transition: 'border-color 0.35s',
              }}>
                <ProjectThumbnail projectId={project.id} />
              </div>
            </CsSection></ScrollReveal>

            {project.insight && (
              <ScrollReveal>
                <CsSection id="csinsight" label="Key Insight" heading="">
                  <div className="callout">
                    <p className="t-label" style={{ color: 'var(--accent)', marginBottom: '8px' }}>From the project</p>
                    <p className="t-sm" style={{ color: 'var(--ink)', lineHeight: 1.72 }}>{'"'}{project.insight}{'"'}</p>
                  </div>
                </CsSection>
              </ScrollReveal>
            )}

            <ScrollReveal>
              <section id="csoutcome" style={{
                borderTop: '1px solid var(--rule)', paddingTop: '48px',
                background: 'var(--sheet)', borderRadius: '16px',
                padding: '28px', marginTop: '0',
                transition: 'background 0.35s',
              }}>
                <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '8px' }}>Outcome</p>
                <h2 style={{
                  fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(22px, 2.5vw, 34px)',
                  fontWeight: 500, letterSpacing: '-0.02em', color: 'var(--ink)',
                  lineHeight: 1.1, marginBottom: '18px',
                }}>
                  What was delivered
                </h2>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
                  {project.outcomePoints.map((pt, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }} className="t-sm">
                      <span style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: 'var(--accent)', flexShrink: 0, marginTop: '7px',
                      }} />
                      <span style={{ color: 'var(--muted)' }}>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {project.tags.map(t => <span key={t} className="chip">{t}</span>)}
                </div>
              </section>
            </ScrollReveal>

          </div>
        </div>
      </div>

      {/* ── Prev / Next ── */}
      <div style={{ borderTop: '1px solid var(--rule)', transition: 'border-color 0.35s' }}>
        <div style={{
          maxWidth: '1320px', margin: '0 auto', padding: '0 40px',
          display: 'grid', gridTemplateColumns: '1fr 1fr',
        }}>
          {prev ? (
            <Link href={`/case-studies/${prev.id}`}
              style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '6px', padding: '32px 32px 32px 0', borderRight: '1px solid var(--rule)' }}
              className="group"
            >
              <span className="t-label" style={{ color: 'var(--muted)' }}>← Previous</span>
              <span style={{
                fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(16px, 2vw, 22px)',
                fontWeight: 500, color: 'var(--ink)', letterSpacing: '-0.02em',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--ink)'}
              >
                {prev.title}
              </span>
            </Link>
          ) : <div />}
          {next ? (
            <Link href={`/case-studies/${next.id}`}
              style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '6px', padding: '32px 0 32px 32px', textAlign: 'right' }}
            >
              <span className="t-label" style={{ color: 'var(--muted)' }}>Next →</span>
              <span style={{
                fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(16px, 2vw, 22px)',
                fontWeight: 500, color: 'var(--ink)', letterSpacing: '-0.02em',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--ink)'}
              >
                {next.title}
              </span>
            </Link>
          ) : <div />}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cs-grid { grid-template-columns: 1fr !important; }
          .cs-grid > aside { display: none !important; }
        }
      `}</style>
    </>
  );
}

function CsSection({ id, label, heading, children }) {
  return (
    <section id={id} style={{ borderTop: '1px solid var(--rule)', paddingTop: '48px', transition: 'border-color 0.35s' }}>
      <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '6px' }}>{label}</p>
      {heading && (
        <h2 style={{
          fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(20px, 2.5vw, 30px)',
          fontWeight: 500, letterSpacing: '-0.022em', color: 'var(--ink)',
          lineHeight: 1.1, marginBottom: '18px', transition: 'color 0.35s',
        }}>
          {heading}
        </h2>
      )}
      {children}
    </section>
  );
}
