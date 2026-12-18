import { Sparkles } from 'lucide-react';

export default function AuthLayout({ children, eyebrow = 'Welcome back', title, subtitle }) {
  return (
    <main className="auth-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <section className="auth-card">
        <aside className="brand-panel">
          <div className="brand-mark"><Sparkles size={20} /></div>
          <div className="brand-copy">
            <p className="brand-name">Student Portal</p>
            <h2>Student access.<br />Made simple.</h2>
            <p>A college authentication project presented by Mohammed Riyaz.</p>
          </div>
          <div className="brand-visual" aria-hidden="true">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="glass-card">
              <span />
              <span />
              <span />
            </div>
          </div>
        </aside>

        <div className="form-panel">
          <div className="mobile-brand">
            <div className="brand-mark"><Sparkles size={18} /></div>
            <span>Student Portal</span>
          </div>
          <div className="form-container">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="subtitle">{subtitle}</p>
            {children}
          </div>
        </div>
      </section>
    </main>
  );
}
