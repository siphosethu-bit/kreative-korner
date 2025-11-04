// src/components/FeaturedGrid.jsx
import PostCard from "./PostCard";

export default function FeaturedGrid({ posts = [] }) {
  if (!posts.length) return null;
  const [a, b, c] = posts;
  return (
    <section id="home" className="kk-section kk-featured">
      <div className="kk-container">
        <div className="kk-grid-featured">
          <PostCard post={a} size="xl" />
          <div className="kk-col">
            <PostCard post={b} size="lg" />
            <PostCard post={c} size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
