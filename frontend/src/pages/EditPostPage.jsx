import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postsAPI } from '../api/posts';
import { useAuth } from '../context/AuthContext';

export default function EditPostPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    postsAPI.getById(id).then(res => {
      if (res.data.author_id !== user?.id) { navigate('/'); return; }
      const { title, content, excerpt, cover_image, is_published } = res.data;
      setForm({ title, content, excerpt: excerpt || '', cover_image: cover_image || '', is_published });
    }).catch(() => navigate('/'));
  }, [id, navigate, user?.id]);

  if (!form) return <div className="text-center py-20 font-body text-ink-500">Loading…</div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true); setError('');
    try {
      const res = await postsAPI.update(id, form);
      navigate(`/post/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.detail || 'Update failed');
    } finally { setSaving(false); }
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="font-display text-3xl font-bold text-ink-900 mb-8">Edit Story</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm font-body">{error}</div>}
        <div>
          <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Title</label>
          <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="input-field text-xl font-display" required />
        </div>
        <div>
          <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Content</label>
          <textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} rows={16} className="input-field resize-none" required />
        </div>
        <div>
          <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Excerpt</label>
          <textarea value={form.excerpt} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} rows={2} className="input-field resize-none" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Cover Image URL</label>
          <input value={form.cover_image} onChange={e => setForm(f => ({ ...f, cover_image: e.target.value }))} className="input-field" placeholder="https://..." />
        </div>
        <label className="flex items-center gap-2 font-body text-sm cursor-pointer">
          <input type="checkbox" checked={form.is_published} onChange={e => setForm(f => ({ ...f, is_published: e.target.checked }))} className="w-4 h-4" />
          Published
        </label>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">{saving ? 'Saving…' : 'Save Changes'}</button>
          <button type="button" onClick={() => navigate(`/post/${id}`)} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </main>
  );
}
