import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import PasswordField from '../components/PasswordField';
import GoogleButton from '../components/GoogleButton';
import '../styles/Login.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!form.password) nextErrors.password = 'Enter your password.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1200);
  };

  return (
    <AuthLayout eyebrow="Welcome back" title="Sign in to Nova" subtitle="Enter your details to access your workspace.">
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <div className={`input-wrap ${errors.email ? 'has-error' : ''}`}>
            <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" autoComplete="email" />
          </div>
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <PasswordField id="password" label="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Enter your password" error={errors.password} visible={showPassword} onToggle={() => setShowPassword(!showPassword)} />
        <div className="form-options">
          <label className="checkbox"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /><span />Remember me</label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? <><span className="spinner" /> Signing in...</> : 'Sign in'}
        </button>
      </form>
      <div className="divider"><span>or continue with</span></div>
      <GoogleButton label="Continue with Google" />
      <p className="auth-switch">New to Nova? <Link to="/signup">Create an account</Link></p>
    </AuthLayout>
  );
}
