import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postsAPI } from '../api/posts';
import { useAuth } from '../context/AuthContext';

export default function MyPostsPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    postsAPI.getMine({ per_page: 50 })
      .then(res => setPosts(res.data.posts))
      .finally(() => setLoading(false));
  }, [user]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this post?')) return;
    await postsAPI.delete(id);
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10 gap-3">
        <h1 className="font-display text-3xl font-bold text-ink-900">My Stories</h1>
        <Link to="/create" className="btn-primary">+ New Story</Link>
      </div>

      {loading ? (
        <div className="text-center py-10 text-ink-500 font-body">Loading…</div>
      ) : posts.length === 0 ? (
        <div className="text-center py-16 text-ink-500 font-body">
          <p className="text-lg mb-4">You haven't written anything yet.</p>
          <Link to="/create" className="btn-primary">Write your first story</Link>
        </div>
      ) : (
        <div className="space-y-0">
          {posts.map(post => (
            <div key={post.id} className="border-b border-parchment-200 py-5 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <Link to={`/post/${post.id}`} className="font-display text-lg font-semibold text-ink-900 hover:text-accent-500 transition-colors line-clamp-1">
                  {post.title}
                </Link>
                <p className="text-xs text-ink-500 font-body mt-1">
                  {new Date(post.created_at).toLocaleDateString()} · {post.comment_count} comments
                  {!post.is_published && <span className="ml-2 bg-parchment-200 text-ink-600 px-1.5 py-0.5 text-xs">Draft</span>}
                </p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Link to={`/edit/${post.id}`} className="btn-secondary text-xs py-1 px-3">Edit</Link>
                <button onClick={() => handleDelete(post.id)} className="btn-danger text-xs py-1 px-3">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
