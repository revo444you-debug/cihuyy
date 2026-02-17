import Header from './components/Header'
import Sidebar from './components/Sidebar'
import CategoryTabs from './components/CategoryTabs'
import VideoGrid from './components/VideoGrid'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1">
          <CategoryTabs />
          <VideoGrid />
        </main>
      </div>
    </div>
  )
}