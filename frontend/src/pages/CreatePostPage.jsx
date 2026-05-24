import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postsAPI } from '../api/posts';

export default function CreatePostPage() {
  const [form, setForm] = useState({ title: '', content: '', excerpt: '', cover_image: '', is_published: true });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true); setError('');
    try {
      const res = await postsAPI.create(form);
      navigate(`/post/${res.data.id}`);
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(Array.isArray(detail) ? detail[0]?.msg : detail || 'Failed to create post');
    } finally { setSaving(false); }
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="font-display text-3xl font-bold text-ink-900 mb-8">New Story</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm font-body">{error}</div>}
        <div>
          <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Title *</label>
          <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="input-field text-xl font-display" placeholder="Your story title…" required />
        </div>
        <div>
          <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Content *</label>
          <textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
            rows={16} className="input-field resize-none leading-relaxed" placeholder="Tell your story…" required />
        </div>
        <div>
          <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Excerpt <span className="font-normal text-ink-400">(optional — auto-generated if blank)</span></label>
          <textarea value={form.excerpt} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} rows={2} className="input-field resize-none" placeholder="Brief summary shown in the feed…" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-ink-700 font-body mb-1">Cover Image URL <span className="font-normal text-ink-400">(optional)</span></label>
          <input value={form.cover_image} onChange={e => setForm(f => ({ ...f, cover_image: e.target.value }))} className="input-field" placeholder="https://…" />
        </div>
        <label className="flex items-center gap-2 font-body text-sm cursor-pointer">
          <input type="checkbox" checked={form.is_published} onChange={e => setForm(f => ({ ...f, is_published: e.target.checked }))} className="w-4 h-4" />
          Publish immediately
        </label>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">{saving ? 'Publishing…' : 'Publish Story'}</button>
          <button type="button" onClick={() => navigate('/')} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </main>
  );
}