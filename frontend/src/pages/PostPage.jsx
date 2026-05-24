import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { postsAPI } from '../api/posts';
import { useAuth } from '../context/AuthContext';
import CommentSection from '../components/CommentSection';
import { PostDetailSkeleton } from '../components/Skeleton';

export default function PostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    postsAPI.getById(id)
      .then(res => setPost(res.data))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Delete this post permanently?')) return;
    await postsAPI.delete(id);
    navigate('/');
  };

  if (loading) return <PostDetailSkeleton />;
  if (!post) return null;

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <Link to="/" className="text-sm text-ink-500 hover:text-ink-900 font-body mb-8 inline-block">← Back to feed</Link>

      <article>
        <header className="mb-8">
          <div className="text-xs text-ink-500 font-body uppercase tracking-widest mb-3">
            By {post.author?.username} · {new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <h1 className="font-display text-4xl font-bold text-ink-900 leading-tight mb-4">{post.title}</h1>
          {post.excerpt && <p className="text-ink-500 font-body text-lg italic border-l-4 border-parchment-400 pl-4">{post.excerpt}</p>}
        </header>

        {/* Author actions */}
        {user?.id === post.author_id && (
          <div className="flex gap-3 mb-8 pb-6 border-b border-parchment-200">
            <Link to={`/edit/${post.id}`} className="btn-secondary text-xs py-1.5 px-3">Edit</Link>
            <button onClick={handleDelete} className="btn-danger text-xs py-1.5 px-3">Delete</button>
          </div>
        )}

        <div className="font-body text-ink-800 leading-relaxed text-lg whitespace-pre-wrap">
          {post.content}
        </div>
      </article>

      <CommentSection postId={post.id} initialComments={post.comments || []} />
    </main>
  );
}