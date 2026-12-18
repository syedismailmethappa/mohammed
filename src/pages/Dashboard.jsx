import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import StatusMessage from '../components/StatusMessage';
import { useAuth } from '../context/AuthContext';
import { getAuthErrorMessage } from '../lib/authErrors';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const { user, signOut, getProfile } = useAuth();
  const navigate = useNavigate();
  const [profileName, setProfileName] = useState(user.user_metadata?.full_name || user.user_metadata?.name || '');
  const [profileError, setProfileError] = useState('');
  const [logoutError, setLogoutError] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;
    getProfile(user.id)
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setProfileError(`Your account profile could not be loaded: ${getAuthErrorMessage(error)}`);
        } else if (data?.full_name) {
          setProfileName(data.full_name);
        } else {
          setProfileError('Your profile record is missing. Run supabase/profiles.sql in the Supabase SQL Editor.');
        }
      })
      .catch((error) => {
        if (active) setProfileError(`Your account profile could not be loaded: ${getAuthErrorMessage(error)}`);
      })
      .finally(() => {
        if (active) setLoadingProfile(false);
      });
    return () => { active = false; };
  }, [getProfile, user.id]);

  const logout = async () => {
    setLogoutError('');
    setLoggingOut(true);
    try {
      await signOut();
      navigate('/login', { replace: true });
    } catch (error) {
      setLogoutError(getAuthErrorMessage(error));
    } finally {
      setLoggingOut(false);
    }
  };

  const displayName = profileName || user.email?.split('@')[0] || 'there';

  return (
    <AuthLayout eyebrow="Your workspace" title={`Welcome, ${displayName}`} subtitle="You're signed in to the Student Portal.">
      <div className="dashboard-details">
        <div>
          <span>Name</span>
          <strong>{loadingProfile ? 'Loading...' : displayName}</strong>
        </div>
        <div>
          <span>Email address</span>
          <strong>{user.email}</strong>
        </div>
      </div>
      <StatusMessage type="error" message={profileError} />
      <StatusMessage type="error" message={logoutError} />
      <button className="primary-button" type="button" onClick={logout} disabled={loggingOut}>
        {loggingOut ? <><span className="spinner" /> Signing out...</> : <><LogOut size={18} /> Sign out</>}
      </button>
    </AuthLayout>
  );
}
