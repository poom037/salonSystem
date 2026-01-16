import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Validate password length
    if (password.length < 6) {
      setLoading(false);
      setError('Password must be at least 6 characters');
      return;
    }

    const {
      data: { user },
      error
    } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: {
          full_name: fullName
        }
      }
    });

    if (error) {
      setLoading(false);
      // eslint-disable-next-line no-console
      console.error('Signup error:', error);
      setError(error.message || 'Failed to create account. Please try again.');
      return;
    }

    if (user) {
      // Create profile with default customer role
      const { error: profileError } = await supabase.from('profiles').insert({
        id: user.id,
        full_name: fullName,
        role: 'customer'
      });

      if (profileError) {
        // eslint-disable-next-line no-console
        console.error('Error creating profile', profileError);
        setLoading(false);
        setError('Account created but failed to set up profile. Please contact support.');
        return;
      }

      // Check if email confirmation is required
      // If user.email is null, confirmation email was sent
      if (!user.email) {
        setLoading(false);
        setError('Please check your email to confirm your account before logging in.');
        setTimeout(() => navigate('/login'), 3000);
        return;
      }
    }

    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card px-8 py-6">
        <h1 className="text-2xl font-semibold text-salon-plum mb-2">
          Create your account
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          Book your next salon visit in seconds and keep track of all your
          appointments.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Full name
            </label>
            <input
              type="text"
              required
              className="w-full rounded-lg border border-slate-200 bg-white/60 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-salon-plum/40"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Email address
            </label>
            <input
              type="email"
              required
              className="w-full rounded-lg border border-slate-200 bg-white/60 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-salon-plum/40"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              className="w-full rounded-lg border border-slate-200 bg-white/60 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-salon-plum/40"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-salon-plum text-white py-2.5 text-sm font-medium shadow-sm hover:shadow-md hover:-translate-y-[1px] transition disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-600 text-center">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-salon-plum hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

