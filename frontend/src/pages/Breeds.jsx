import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client'
import { MOCK_BREEDS } from '../api/mockData'

export default function Breeds() {
  const [breeds, setBreeds] = useState(MOCK_BREEDS)

  useEffect(() => {
    client.get('/breeds/?ordering=name')
      .then(res => {
        if (res.data?.results && res.data.results.length > 0) {
          setBreeds(res.data.results)
        }
      })
      .catch(() => {})
  }, [])

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-end mb-4 border-bottom pb-3">
        <div>
          <span className="text-uppercase font-monospace text-warning fw-bold small tracking-wider">
            <i className="bi bi-bookmarks me-1"></i> Breed Registry
          </span>
          <h1 className="display-5 fw-bold font-display m-0">
            Catalogued <em className="fst-italic text-warning">Horse Breeds</em>
          </h1>
          <p className="text-muted m-0 mt-1 fs-6">From tent-pegging desert horses to imported dressage bloodlines across the country.</p>
        </div>
      </div>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {breeds.map(b => (
          <div key={b.id} className="col">
            <div className="card h-100 border-0 shadow-sm p-4 rounded-4 transition-all hover-shadow bg-gradient d-flex flex-column" style={{ background: '#FFFFFF', border: '1px solid rgba(212, 175, 55, 0.15)' }}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h3 className="h4 fw-bold font-display text-dark mb-0">{b.name}</h3>
                <span className="badge bg-warning-subtle text-warning-emphasis font-monospace border border-warning-subtle px-2.5 py-1 rounded-pill small">
                  <i className="bi bi-globe me-1"></i>{b.origin_country}
                </span>
              </div>
              <p className="text-muted small fst-italic mb-3">
                <i className="bi bi-award text-warning me-1"></i> <strong className="text-dark">Known for:</strong> {b.known_for}
              </p>
              <p className="card-text text-secondary small mb-4 flex-grow-1">
                {b.description}
              </p>
              <div className="pt-3 border-top mt-auto d-flex justify-content-between align-items-center">
                <span className="badge bg-light text-dark border font-monospace">
                  {b.horse_count || 6} active listing{(b.horse_count !== 1) && 's'}
                </span>
                <Link to={`/horses?breed=${b.id}`} className="btn btn-outline-warning text-dark btn-sm rounded-pill px-3 fw-bold">
                  Explore Breed <i className="bi bi-arrow-right ms-1"></i>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
