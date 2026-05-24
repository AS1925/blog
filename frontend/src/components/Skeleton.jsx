export function PostSkeleton() {
  return (
    <div className="skeleton-post" aria-hidden="true">
      <div className="skeleton-line short" />
      <div className="skeleton-line title" />
      <div className="skeleton-line" />
      <div className="skeleton-line medium" />
    </div>
  );
}

export function PostDetailSkeleton() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <div className="skeleton-detail" aria-hidden="true">
        <div className="skeleton-line short" />
        <div className="skeleton-line hero-title" />
        <div className="skeleton-line" />
        <div className="skeleton-line" />
        <div className="skeleton-line medium" />
      </div>
    </main>
  );
}
