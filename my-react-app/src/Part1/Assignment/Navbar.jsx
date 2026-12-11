export default function Navbar() {
  return (
    <header className="st-navbar">
      <div className="st-brand">
        <button className="icon-btn" aria-label="Menu">☰</button>
        <span className="st-logo">▶</span> Streamly
      </div>

      <div className="st-search">
        <div className="st-search-box">
          <input type="text" placeholder="Search" />
          <button aria-label="Search">🔍</button>
        </div>
        <button className="icon-btn" aria-label="Search with your voice">🎤</button>
      </div>

      <div className="st-nav-actions">
        <button className="st-create">＋ Create</button>
        <button className="icon-btn" aria-label="Notifications">🔔</button>
        <div className="st-avatar">PS</div>
      </div>
    </header>
  )
}