'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';

const ease = [0.22, 1, 0.36, 1];

const contacts = [
  { label: 'Email',    value: 'rajeshmm5321@gmail.com',        href: 'mailto:rajeshmm5321@gmail.com',              note: 'Best way to reach me — I reply within a day.' },
  { label: 'LinkedIn', value: 'linkedin.com/in/rajeshmmysoremath', href: 'https://linkedin.com/in/rajeshmmysoremath', note: 'Work history and profile.' },
  { label: 'Phone',    value: '+91 84311 57174',                href: 'tel:+918431157174',                           note: 'Available during IST hours.' },
];

export default function ContactClient() {
  return (
    <>
      {/* Header */}
      <section style={{
        maxWidth: '1320px', margin: '0 auto',
        padding: 'clamp(100px,12vh,140px) 40px 0',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease }}
        >
          <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '16px' }}>Contact</p>

          <h1 className="t-super" style={{
            fontFamily: 'var(--font-cormorant)',
            color: 'var(--ink)', marginBottom: '24px',
            fontStyle: 'italic', fontWeight: 400,
          }}>
            Get in touch.
          </h1>

          <p className="t-body" style={{
            color: 'var(--muted)', maxWidth: '380px',
            lineHeight: 1.78, marginBottom: '48px',
          }}>
            Open to full-time roles, contract projects, or just a conversation
            about UX. I typically respond within a day.
          </p>
        </motion.div>
      </section>

      {/* Contact links */}
      <section style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 40px clamp(64px,8vw,112px)' }}>
        <div style={{ borderTop: '1px solid var(--rule)', transition: 'border-color 0.35s' }}>
          {contacts.map(({ label, value, href, note }, i) => (
            <ScrollReveal key={label} delay={i * 0.07}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '32px 0', borderBottom: '1px solid var(--rule)',
                  textDecoration: 'none',
                  transition: 'background 0.3s',
                  margin: '0 -40px', paddingLeft: '40px', paddingRight: '40px',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--sheet)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div>
                  <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '6px', opacity: 0.65 }}>
                    {label}
                  </p>
                  <p style={{
                    fontFamily: 'var(--font-cormorant)',
                    fontSize: 'clamp(18px, 2.8vw, 36px)',
                    fontWeight: 500, letterSpacing: '-0.022em',
                    color: 'var(--ink)', lineHeight: 1,
                    marginBottom: '6px',
                    transition: 'color 0.25s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--ink)'}
                  >
                    {value}
                  </p>
                  <p className="t-xs" style={{ color: 'var(--muted)', opacity: 0.6 }}>{note}</p>
                </div>
                <motion.span
                  style={{ fontSize: '20px', color: 'var(--muted)', transition: 'color 0.2s' }}
                  whileHover={{ x: 3, y: -3 }}
                  transition={{ duration: 0.18 }}
                >
                  ↗
                </motion.span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Location strip */}
      <section style={{
        borderTop: '1px solid var(--rule)',
        background: 'var(--sheet)',
        transition: 'background 0.35s, border-color 0.35s',
      }}>
        <div style={{
          maxWidth: '1320px', margin: '0 auto',
          padding: '24px 40px',
          display: 'flex', flexWrap: 'wrap',
          alignItems: 'center', justifyContent: 'space-between', gap: '12px',
        }}>
          <ScrollReveal>
            <p className="t-sm" style={{ color: 'var(--muted)' }}>
              Based in{' '}
              <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Bengaluru, India</strong>.
              {' '}Working remotely from Davangere. Available for remote work globally.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.07}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                width: '7px', height: '7px', borderRadius: '50%',
                background: '#4ADE80', animation: 'blink 2s ease-in-out infinite',
              }} />
              <p className="t-xs" style={{ color: 'var(--muted)' }}>
                Open to new opportunities
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
