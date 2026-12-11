import Navbar from './solution/Navbar.jsx'
import Sidebar from './solution/Sidebar.jsx'
import CategoryChips from './solution/CategoryChips.jsx'
import VideoGrid from './solution/VideoGrid.jsx'

export default function StreamlyHome() {
  return (
    <div className="st-app">
      <Navbar />
      <div className="st-layout">
        <Sidebar />
        <main className="st-main">
          <CategoryChips />
          <VideoGrid />
        </main>
      </div>
    </div>
  )
}