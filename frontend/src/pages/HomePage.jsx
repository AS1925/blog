import { useState, useEffect } from 'react';
import { postsAPI } from '../api/posts';
import PostCard from '../components/PostCard';
import { PostSkeleton } from '../components/Skeleton';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    postsAPI.getAll({ page, per_page: 10 })
      .then(res => {
        setPosts(res.data.posts);
        setTotalPages(res.data.total_pages);
      })
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <header className="mb-10 border-b-2 border-ink-900 pb-6">
        <h1 className="font-display text-4xl font-bold text-ink-900 italic">Ani Blog</h1>
        <p className="text-ink-500 font-body mt-1">Write, read, and discuss thoughtful posts</p>
      </header>

      {loading
        ? Array(5).fill(0).map((_, i) => <PostSkeleton key={i} />)
        : posts.length > 0
          ? posts.map(post => <PostCard key={post.id} post={post} />)
          : <div className="state-message">No posts yet. Register and publish the first story.</div>
      }

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex gap-2 mt-8 justify-center">
          <button onClick={() => setPage(p => p - 1)} disabled={page === 1} className="btn-secondary disabled:opacity-40">← Prev</button>
          <span className="px-4 py-2 font-body text-ink-600">{page} / {totalPages}</span>
          <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages} className="btn-secondary disabled:opacity-40">Next →</button>
        </div>
      )}
    </main>
  );
}
