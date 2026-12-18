import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import PasswordField from '../components/PasswordField';
import GoogleButton from '../components/GoogleButton';
import '../styles/Signup.css';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [visible, setVisible] = useState({ password: false, confirmPassword: false });
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const strength = useMemo(() => {
    let score = 0;
    if (form.password.length >= 8) score++;
    if (/[A-Z]/.test(form.password) && /[a-z]/.test(form.password)) score++;
    if (/\d/.test(form.password)) score++;
    if (/[^A-Za-z0-9]/.test(form.password)) score++;
    return score;
  }, [form.password]);

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (form.password.length < 8) nextErrors.password = 'Use at least 8 characters.';
    if (!form.confirmPassword) nextErrors.confirmPassword = 'Confirm your password.';
    else if (form.password !== form.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.';
    if (!terms) nextErrors.terms = 'Please accept the Terms and Conditions.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1200);
  };

  const strengthLabel = ['Too weak', 'Fair', 'Good', 'Strong', 'Excellent'][strength];

  return (
    <AuthLayout eyebrow="Start for free" title="Create your account" subtitle="Join Nova and bring your best work together.">
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="name">Full name</label>
          <div className={`input-wrap ${errors.name ? 'has-error' : ''}`}><input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Alex Morgan" autoComplete="name" /></div>
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="signup-email">Email address</label>
          <div className={`input-wrap ${errors.email ? 'has-error' : ''}`}><input id="signup-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" autoComplete="email" /></div>
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <PasswordField id="signup-password" label="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Create a password" error={errors.password} visible={visible.password} onToggle={() => setVisible({ ...visible, password: !visible.password })} autoComplete="new-password" />
        {form.password && (
          <div className="strength">
            <div className="strength-bars">{[1, 2, 3, 4].map((bar) => <span key={bar} className={bar <= strength ? `active level-${strength}` : ''} />)}</div>
            <small>{strengthLabel}</small>
          </div>
        )}
        <PasswordField id="confirm-password" label="Confirm password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} placeholder="Re-enter your password" error={errors.confirmPassword} visible={visible.confirmPassword} onToggle={() => setVisible({ ...visible, confirmPassword: !visible.confirmPassword })} autoComplete="new-password" />
        <label className="checkbox terms"><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} /><span /><span>I agree to the <a href="#terms">Terms and Conditions</a></span></label>
        {errors.terms && <p className="field-error terms-error">{errors.terms}</p>}
        <button className="primary-button" type="submit" disabled={loading}>{loading ? <><span className="spinner" /> Creating account...</> : 'Create account'}</button>
      </form>
      <div className="divider"><span>or sign up with</span></div>
      <GoogleButton label="Continue with Google" />
      <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
    </AuthLayout>
  );
}
