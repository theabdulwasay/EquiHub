import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import HorseList from './pages/HorseList'
import HorseDetail from './pages/HorseDetail'
import HorseForm from './pages/HorseForm'
import MyListings from './pages/MyListings'
import Breeds from './pages/Breeds'
import Login from './pages/Login'
import Register from './pages/Register'
import Forum from './pages/Forum'
import CategoryTopics from './pages/CategoryTopics'
import TopicDetail from './pages/TopicDetail'
import NewTopic from './pages/NewTopic'

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main style={{flex: 1}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/horses" element={<HorseList />} />
          <Route path="/horses/new" element={<ProtectedRoute><HorseForm /></ProtectedRoute>} />
          <Route path="/horses/:id" element={<HorseDetail />} />
          <Route path="/horses/:id/edit" element={<ProtectedRoute><HorseForm /></ProtectedRoute>} />
          <Route path="/my-listings" element={<ProtectedRoute><MyListings /></ProtectedRoute>} />
          <Route path="/breeds" element={<Breeds />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/forum/:slug" element={<CategoryTopics />} />
          <Route path="/forum/:slug/new" element={<ProtectedRoute><NewTopic /></ProtectedRoute>} />
          <Route path="/forum/topic/:id" element={<TopicDetail />} />
          <Route path="*" element={
            <div className="container section">
              <div className="empty-state">
                <h3>Page not found</h3>
                <p>The page you're looking for doesn't exist.</p>
              </div>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
