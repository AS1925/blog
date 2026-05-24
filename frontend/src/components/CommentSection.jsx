import { useState } from 'react';
import { Link } from 'react-router-dom';
import { commentsAPI } from '../api/comments';
import { useAuth } from '../context/AuthContext';

export default function CommentSection({ postId, initialComments }) {
  const { user, isAuthenticated } = useAuth();
  const [comments, setComments] = useState(initialComments);
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const submitComment = async (event) => {
    event.preventDefault();
    if (!content.trim()) return;

    setSaving(true);
    setError('');
    try {
      const res = await commentsAPI.create(postId, { content });
      setComments((current) => [...current, res.data]);
      setContent('');
    } catch (err) {
      setError(err.response?.data?.detail || 'Could not add your comment');
    } finally {
      setSaving(false);
    }
  };

  const deleteComment = async (commentId) => {
    if (!confirm('Delete this comment?')) return;
    await commentsAPI.delete(postId, commentId);
    setComments((current) => current.filter((comment) => comment.id !== commentId));
  };

  return (
    <section className="comments-section">
      <h2>Comments</h2>

      {isAuthenticated ? (
        <form onSubmit={submitComment} className="comment-form">
          {error && <div className="error-box">{error}</div>}
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className="input-field resize-none"
            rows={4}
            placeholder="Share your response..."
            maxLength={2000}
            required
          />
          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
            {saving ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      ) : (
        <p className="comment-login">
          <Link to="/login">Sign in</Link> to join the conversation.
        </p>
      )}

      <div className="comment-list">
        {comments.length === 0 ? (
          <p className="empty-note">No comments yet. Start the conversation.</p>
        ) : comments.map((comment) => (
          <article key={comment.id} className="comment">
            <div className="comment-header">
              <strong>{comment.author?.username || 'Reader'}</strong>
              <span>{new Date(comment.created_at).toLocaleString()}</span>
            </div>
            <p>{comment.content}</p>
            {user?.id === comment.author_id && (
              <button type="button" onClick={() => deleteComment(comment.id)} className="comment-delete">
                Delete
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
