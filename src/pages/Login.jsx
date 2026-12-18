import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import PasswordField from '../components/PasswordField';
import GoogleButton from '../components/GoogleButton';
import StatusMessage from '../components/StatusMessage';
import { useAuth } from '../context/AuthContext';
import { getAuthErrorMessage } from '../lib/authErrors';
import { isValidEmail } from '../lib/validation';
import '../styles/Login.css';

export default function Login() {
  const { signIn, signInWithGoogle, configured, initializationError } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const search = new URLSearchParams(window.location.search);
  const notice = search.has('verified')
    ? 'Your email is verified. You can now sign in.'
    : search.has('password_reset')
      ? 'Your password has been updated. Sign in with your new password.'
      : '';

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!isValidEmail(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!form.password) nextErrors.password = 'Enter your password.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setFormError('');
    setLoading(true);
    try {
      const { session } = await signIn({ ...form, remember });
      if (session) {
        navigate('/dashboard', { replace: true });
      } else {
        setFormError('Check your email for a verification link before signing in.');
      }
    } catch (error) {
      setFormError(getAuthErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const continueWithGoogle = async () => {
    setFormError('');
    setLoading(true);
    try {
      await signInWithGoogle(remember);
    } catch (error) {
      setFormError(getAuthErrorMessage(error));
      setLoading(false);
    }
  };

  return (
    <AuthLayout eyebrow="Welcome back" title="Sign in to Nova" subtitle="Enter your details to access your workspace.">
      {!configured && <StatusMessage type="error" message="Authentication is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY." />}
      {initializationError && <StatusMessage type="error" message={`Could not restore your session: ${initializationError}`} />}
      <StatusMessage type="success" message={notice} />
      <StatusMessage type="error" message={formError} />
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <div className={`input-wrap ${errors.email ? 'has-error' : ''}`}>
            <input id="email" type="email" value={form.email} onChange={(event) => { setForm({ ...form, email: event.target.value }); setErrors({ ...errors, email: '' }); }} placeholder="you@company.com" autoComplete="email" aria-invalid={Boolean(errors.email)} />
          </div>
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <PasswordField id="password" label="Password" value={form.password} onChange={(event) => { setForm({ ...form, password: event.target.value }); setErrors({ ...errors, password: '' }); }} placeholder="Enter your password" error={errors.password} visible={showPassword} onToggle={() => setShowPassword(!showPassword)} />
        <div className="form-options">
          <label className="checkbox"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /><span />Remember me</label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <button className="primary-button" type="submit" disabled={loading || !configured}>
          {loading ? <><span className="spinner" /> Signing in...</> : 'Sign in'}
        </button>
      </form>
      <div className="divider"><span>or continue with</span></div>
      <GoogleButton label="Continue with Google" onClick={continueWithGoogle} disabled={loading || !configured} />
      <p className="auth-switch">New to Nova? <Link to="/signup">Create an account</Link></p>
    </AuthLayout>
  );
}
