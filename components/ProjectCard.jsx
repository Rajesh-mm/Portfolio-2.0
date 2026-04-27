'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ProjectThumbnail from './ProjectThumbnail';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ duration: 0.62, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/case-studies/${project.id}`}
        style={{ textDecoration: 'none', display: 'block' }}
        className="card"
      >
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        }}>
          {/* Left — thumbnail */}
          <motion.div
            style={{ overflow: 'hidden', position: 'relative', aspectRatio: '16/9' }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectThumbnail projectId={project.id} />
            <span style={{
              position: 'absolute', top: '12px', left: '14px',
              background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)',
              color: 'rgba(255,255,255,0.65)',
              borderRadius: '99px', padding: '3px 10px',
              fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.12)',
            }}>
              {project.year}
            </span>
            <span style={{
              position: 'absolute', top: '12px', right: '14px',
              background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)',
              color: 'rgba(255,255,255,0.65)',
              borderRadius: '99px', padding: '3px 10px',
              fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.12)',
            }}>
              {project.type}
            </span>
          </motion.div>

          {/* Right — info */}
          <div style={{
            padding: '32px 32px',
            borderLeft: '1px solid var(--rule)',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            gap: '20px',
            background: 'var(--bg)',
            transition: 'background 0.35s',
          }}>
            <div>
              {/* Number + category */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <span style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '48px', fontWeight: 300,
                  color: 'var(--rule)', lineHeight: 1,
                  letterSpacing: '-0.03em',
                  transition: 'color 0.3s',
                }}>
                  {project.number}
                </span>
                <span className="t-label" style={{ color: 'var(--muted)', textAlign: 'right' }}>
                  {project.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="t-title" style={{
                color: 'var(--ink)', marginBottom: '16px',
                transition: 'color 0.3s',
              }}>
                {project.title}
              </h3>

              {/* Problem */}
              <div style={{ marginBottom: '12px' }}>
                <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '6px' }}>Problem</p>
                <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.65 }}>
                  {project.problem_short}
                </p>
              </div>

              {/* Rule */}
              <div className="hr" style={{ margin: '14px 0' }} />

              {/* Approach */}
              <div>
                <p className="t-label" style={{ color: 'var(--muted)', marginBottom: '6px' }}>Approach</p>
                <p className="t-xs" style={{ color: 'var(--muted)', lineHeight: 1.65 }}>
                  {project.approach_short}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                {project.tags.map(t => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="t-xs" style={{ color: 'var(--muted)' }}>
                  {project.role} · {project.timeline}
                </span>
                <motion.span
                  style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink)', transition: 'color 0.2s' }}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  View →
                </motion.span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
