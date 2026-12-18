import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/AuthContext';

export default function ThankYou() {
  const { user } = useAuth();
  const name = user.user_metadata?.full_name || user.user_metadata?.name || 'there';

  return (
    <AuthLayout
      eyebrow="Sign-in complete"
      title={`Thank you, ${name}!`}
      subtitle="You have signed in successfully."
    >
      <p className="presenter-credit">College project presented by Mohammed Riyaz.</p>
      <Link className="primary-button" to="/dashboard">Continue to dashboard</Link>
    </AuthLayout>
  );
}
