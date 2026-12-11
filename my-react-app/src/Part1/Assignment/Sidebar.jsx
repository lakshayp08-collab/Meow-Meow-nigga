export default function Sidebar() {
  return (
    <aside className="st-sidebar">
      <a className="st-side-link active" href="#">🏠 <span>Home</span></a>
      <a className="st-side-link" href="#">⚡ <span>Shorts</span></a>
      <a className="st-side-link" href="#">📺 <span>Subscriptions</span></a>

      <div className="st-side-divider"></div>
      <p className="st-side-title">You ›</p>
      <a className="st-side-link" href="#">🕘 <span>History</span></a>
      <a className="st-side-link" href="#">⏰ <span>Watch later</span></a>
      <a className="st-side-link" href="#">👍 <span>Liked videos</span></a>

      <div className="st-side-divider"></div>
      <p className="st-side-title">Explore</p>
      <a className="st-side-link" href="#">🔥 <span>Trending</span></a>
      <a className="st-side-link" href="#">🎵 <span>Music</span></a>
      <a className="st-side-link" href="#">🏏 <span>Cricket</span></a>
      <a className="st-side-link" href="#">💡 <span>Learning</span></a>
    </aside>
  )
}