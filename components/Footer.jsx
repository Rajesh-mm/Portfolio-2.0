import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--rule)',
      background: 'var(--bg)',
      transition: 'background 0.35s, border-color 0.35s',
    }}>
      <div style={{
        maxWidth: '1320px', margin: '0 auto',
        padding: '28px 40px',
        display: 'flex', flexWrap: 'wrap',
        alignItems: 'center', justifyContent: 'space-between', gap: '16px',
      }}>
        <p style={{ fontSize: '13px', color: 'var(--muted)' }}>
          <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '15px', color: 'var(--ink)', fontWeight: 500 }}>
            Rajesh M Mysoremath
          </span>
          {' · '}UX Designer · Bengaluru
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
          {[
            { l: 'LinkedIn', h: 'https://linkedin.com/in/rajeshmmysoremath' },
            { l: 'Email',    h: 'mailto:rajeshmm5321@gmail.com' },
          ].map(({ l, h }) => (
            <Link key={l} href={h}
              target={h.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="link-hover"
              style={{ fontSize: '12px', color: 'var(--muted)', textDecoration: 'none', transition: 'color 0.2s' }}>
              {l}
            </Link>
          ))}
        </div>
        <p style={{ fontSize: '11px', color: 'var(--muted)', opacity: 0.6 }}>© 2026</p>
      </div>
    </footer>
  );
}
