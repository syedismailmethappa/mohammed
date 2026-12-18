import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import '../styles/ForgotPassword.css';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1000);
  };

  return (
    <AuthLayout eyebrow="Account recovery" title="Forgot password?" subtitle="No worries. Enter your email and we'll send reset instructions.">
      {sent ? (
        <div className="success-state">
          <div className="success-icon"><CheckCircle2 size={28} /></div>
          <h2>Check your inbox</h2>
          <p>We've sent a password reset link to <strong>{email}</strong>.</p>
          <Link className="primary-button success-button" to="/login"><ArrowLeft size={18} /> Back to sign in</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="recovery-email">Email address</label>
            <div className={`input-wrap icon-input ${error ? 'has-error' : ''}`}>
              <Mail size={18} />
              <input id="recovery-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="email" />
            </div>
            {error && <p className="field-error">{error}</p>}
          </div>
          <button className="primary-button" type="submit" disabled={loading}>{loading ? <><span className="spinner" /> Sending link...</> : 'Send reset link'}</button>
        </form>
      )}
      {!sent && <Link className="back-link" to="/login"><ArrowLeft size={16} /> Back to sign in</Link>}
    </AuthLayout>
  );
}
