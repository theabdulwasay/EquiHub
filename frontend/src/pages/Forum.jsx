import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client'
import { MOCK_CATEGORIES } from '../api/mockData'

export default function Forum() {
  const [categories, setCategories] = useState(MOCK_CATEGORIES)

  useEffect(() => {
    client.get('/forum/categories/')
      .then(res => {
        if (res.data?.results && res.data.results.length > 0) {
          setCategories(res.data.results)
        }
      })
      .catch(() => {})
  }, [])

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-end mb-4 border-bottom pb-3">
        <div>
          <span className="text-uppercase font-monospace text-warning fw-bold small tracking-wider">
            <i className="bi bi-chat-quote me-1"></i> Community Hub
          </span>
          <h1 className="display-5 fw-bold font-display m-0">
            Sarpanah <em className="fst-italic text-warning">Equestrian Forum</em>
          </h1>
          <p className="text-muted m-0 mt-1 fs-6">Tent pegging technique, health questions, breeding advice &mdash; from riders and breeders.</p>
        </div>
      </div>

      <div className="row row-cols-1 row-cols-md-2 g-4">
        {categories.map(c => (
          <div key={c.id} className="col">
            <Link to={`/forum/${c.slug}`} className="card h-100 text-decoration-none border-0 shadow-sm p-4 rounded-4 transition-all hover-shadow bg-white d-flex flex-row align-items-start gap-3 border" style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}>
              <span className="display-5 p-3 rounded-4 bg-warning bg-opacity-10 text-dark border border-warning border-opacity-25 d-flex align-items-center justify-content-center" style={{ minWidth: '70px', height: '70px' }}>
                {c.icon || '💬'}
              </span>
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <h3 className="h4 fw-bold font-display text-dark mb-0">{c.name}</h3>
                  <span className="badge bg-success-subtle text-success-emphasis border border-success-subtle font-monospace rounded-pill">
                    {c.topic_count || 0} topic{(c.topic_count !== 1) && 's'}
                  </span>
                </div>
                <p className="text-secondary small mb-2">{c.description}</p>
                <span className="text-warning fw-bold small font-monospace fst-italic">
                  Join Discussion <i className="bi bi-arrow-right ms-1"></i>
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
