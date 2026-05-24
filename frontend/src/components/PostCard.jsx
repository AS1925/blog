import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  const date = new Date(post.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <article className="post-card">
      {post.cover_image && (
        <Link to={`/post/${post.id}`} className="post-card-image" aria-label={post.title}>
          <img src={post.cover_image} alt="" loading="lazy" />
        </Link>
      )}
      <div className="post-card-body">
        <div className="meta-row">
          <span>{post.author?.username || 'Unknown author'}</span>
          <span>{date}</span>
          <span>{post.comment_count} comments</span>
        </div>
        <Link to={`/post/${post.id}`} className="post-card-title">
          {post.title}
        </Link>
        {post.excerpt && <p className="post-card-excerpt">{post.excerpt}</p>}
      </div>
    </article>
  );
}
