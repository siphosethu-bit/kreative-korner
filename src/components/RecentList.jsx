// src/components/RecentList.jsx
export default function RecentList({ posts = [] }) {
  return (
    <section id="latest" className="kk-section kk-latest">
      <div className="kk-container kk-two-col">
        <div className="kk-list">
          <h2 className="kk-h2">Latest Posts</h2>
          <ul className="kk-rows">
            {posts.map((p) => (
              <li key={p.id} className="kk-row">
                <div className="thumb" style={{ backgroundImage: `url(${p.image})` }} />
                <div className="txt">
                  <div className="kk-tags">
                    {p.tags?.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <h3>{p.title}</h3>
                  <p className="kk-meta">
                    By {p.author} • {p.date}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="kk-side">
          <div className="kk-card-side">
            <h3>Follow Us</h3>
            <div className="socials">
              <a>FB • 10K</a>
              <a>IG • 500K</a>
              <a>YT • 500</a>
              <a>TW • 21K</a>
            </div>
          </div>

          <div className="kk-card-side">
            <h3>Trending</h3>
            <ul className="trend">
              {posts.slice(0, 3).map((p) => (
                <li key={p.id}>{p.title}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
