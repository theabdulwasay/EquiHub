import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client'
import HorseCard from '../components/HorseCard'

export default function MyListings() {
  const [horses, setHorses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    client.get('/horses/mine/').then(res => {
      setHorses(res.data.results || res.data)
      setLoading(false)
    })
  }, [])

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-end mb-4 border-bottom pb-3">
        <div>
          <span className="text-uppercase font-monospace text-warning fw-bold small tracking-wider">
            <i className="bi bi-shield-lock me-1"></i> Owner Dashboard
          </span>
          <h1 className="display-5 fw-bold font-display m-0">
            My <em className="fst-italic text-warning">Horse Listings</em>
          </h1>
          <p className="text-muted m-0 mt-1 font-monospace small">Manage your active marketplace listings and inquiries.</p>
        </div>
        <Link to="/horses/new" className="btn btn-warning fw-bold rounded-pill px-4 shadow-sm">
          <i className="bi bi-plus-lg me-1"></i> Post New Horse
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-warning" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 font-monospace text-muted fst-italic">Fetching your listings…</p>
        </div>
      ) : horses.length === 0 ? (
        <div className="card border-0 shadow-sm p-5 text-center rounded-4">
          <i className="bi bi-card-checklist display-3 text-muted mb-3"></i>
          <h3 className="h4 fw-bold font-display text-dark">You haven't listed any horses yet</h3>
          <p className="text-muted fst-italic mb-4">Create your first listing to reach horse buyers across Pakistan.</p>
          <div>
            <Link to="/horses/new" className="btn btn-warning fw-bold rounded-pill px-4">
              <i className="bi bi-plus-lg me-1"></i> Create First Listing
            </Link>
          </div>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {horses.map(h => <HorseCard key={h.id} horse={h} />)}
        </div>
      )}
    </div>
  )
}
