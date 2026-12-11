export default function VideoGrid() {
  return (
    <div className="st-grid">
      <article className="st-card">
        <div className="st-thumb" style={{ background: 'linear-gradient(135deg, #dbeafe, #c7d2fe)' }}>
          <span>⚛️</span>
          <span className="st-duration">1:41:20</span>
        </div>
        <div className="st-card-body">
          <div className="st-channel-avatar" style={{ background: '#5b4fe0' }}>C</div>
          <div>
            <h3 className="st-title">React in 100 minutes — build 5 real projects from scratch</h3>
            <p className="st-channel">CodeWithAarav <span className="st-check">✓</span></p>
            <p className="st-meta">1.2M views · 3 weeks ago</p>
          </div>
        </div>
      </article>

      <article className="st-card">
        <div className="st-thumb" style={{ background: 'linear-gradient(135deg, #ffedd5, #fed7aa)' }}>
          <span>🍢</span>
          <span className="st-duration">18:32</span>
        </div>
        <div className="st-card-body">
          <div className="st-channel-avatar" style={{ background: '#f97316' }}>F</div>
          <div>
            <h3 className="st-title">Mumbai street food tour: the ₹500 challenge</h3>
            <p className="st-channel">Foodie Trails</p>
            <p className="st-meta">845K views · 5 days ago</p>
          </div>
        </div>
      </article>

      <article className="st-card">
        <div className="st-thumb" style={{ background: 'linear-gradient(135deg, #ede9fe, #ddd6fe)' }}>
          <span>🎧</span>
          <span className="st-duration st-live">● LIVE</span>
        </div>
        <div className="st-card-body">
          <div className="st-channel-avatar" style={{ background: '#8b5cf6' }}>C</div>
          <div>
            <h3 className="st-title">Lo-fi beats to study and code to — 24/7 radio</h3>
            <p className="st-channel">Chill Station <span className="st-check">✓</span></p>
            <p className="st-meta">12K watching</p>
          </div>
        </div>
      </article>

      <article className="st-card">
        <div className="st-thumb" style={{ background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)' }}>
          <span>🌐</span>
          <span className="st-duration">12:07</span>
        </div>
        <div className="st-card-body">
          <div className="st-channel-avatar" style={{ background: '#10b981' }}>T</div>
          <div>
            <h3 className="st-title">How the internet actually works (explained simply)</h3>
            <p className="st-channel">TechSimplified <span className="st-check">✓</span></p>
            <p className="st-meta">3.4M views · 1 year ago</p>
          </div>
        </div>
      </article>
    </div>
  )
}