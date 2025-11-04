// src/components/PostCard.jsx
export default function PostCard({ post, size = "md" }) {
  return (
    <article className={`kk-card kk-${size}`}>
      <div className="kk-card-img" style={{ backgroundImage: `url(${post.image})` }} />
      <div className="kk-card-body">
        <div className="kk-tags">
          {post.tags?.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <h3 className="kk-title">{post.title}</h3>
        {post.excerpt && <p className="kk-excerpt">{post.excerpt}</p>}
        <p className="kk-meta">
          By {post.author} • {post.date}
        </p>
      </div>
    </article>
  );
}
