import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [form, setForm] = useState({ username: '', email: '', password: '', full_name: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await authAPI.register(form);
      login(res.data.access_token, res.data.user);
      navigate('/');
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(Array.isArray(detail) ? detail[0]?.msg : detail || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-3xl font-bold text-ink-900 mb-1">Join Ani Blog</h1>
        <p className="text-ink-500 font-body mb-8">Create your account and start writing</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm font-body">{error}</div>}
          <div>
            <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Username</label>
            <input value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))} className="input-field" placeholder="yourname" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Email</label>
            <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="input-field" placeholder="you@example.com" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Password</label>
            <input type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} className="input-field" placeholder="min 6 characters" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Full Name <span className="font-normal text-ink-400">(optional)</span></label>
            <input value={form.full_name} onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))} className="input-field" placeholder="Jane Smith" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary justify-center disabled:opacity-50 mt-2">
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>
        <p className="text-sm text-ink-500 font-body mt-6 text-center">
          Already have an account? <Link to="/login" className="text-accent-500 font-semibold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
