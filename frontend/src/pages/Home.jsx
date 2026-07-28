import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client'
import HorseCard from '../components/HorseCard'
import { MOCK_HORSES, MOCK_BREEDS } from '../api/mockData'

export default function Home() {
  const [horses, setHorses] = useState(MOCK_HORSES)
  const [breeds, setBreeds] = useState(MOCK_BREEDS)
  const [stats, setStats] = useState({ horses: 21, breeds: 8, topics: 12 })

  useEffect(() => {
    client.get('/horses/?ordering=-created_at')
      .then(res => {
        if (res.data?.results && res.data.results.length > 0) {
          setHorses(res.data.results.slice(0, 6))
          setStats(s => ({ ...s, horses: res.data.count }))
        }
      })
      .catch(() => {})

    client.get('/breeds/')
      .then(res => {
        if (res.data?.results && res.data.results.length > 0) {
          setBreeds(res.data.results.slice(0, 6))
          setStats(s => ({ ...s, breeds: res.data.count }))
        }
      })
      .catch(() => {})

    client.get('/forum/topics/')
      .then(res => {
        if (res.data?.count) {
          setStats(s => ({ ...s, topics: res.data.count }))
        }
      })
      .catch(() => {})
  }, [])

  return (
    <div>
      {/* Hero Section with Horse Background Image */}
      <section 
        className="hero py-5 text-light position-relative overflow-hidden shadow-lg" 
        style={{ 
          backgroundImage: `linear-gradient(180deg, rgba(17, 34, 26, 0.75) 0%, rgba(10, 20, 16, 0.88) 100%), url('/hero_horse.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          minHeight: '520px'
        }}
      >
        <div className="container py-5 position-relative z-2">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="badge bg-warning text-dark font-monospace text-uppercase tracking-wider px-3 py-2 mb-3 rounded-pill shadow-sm">
                <i className="bi bi-star-fill me-1"></i> Marketplace &amp; Community
              </span>
              <h1 className="display-3 fw-bold mb-4 font-display text-white text-shadow">
                Buy, sell, &amp; talk horses &mdash; <em className="fst-italic text-warning fw-serif">from Marwari to Thoroughbred</em>.
              </h1>
              <p className="lead text-light opacity-90 mb-4 pe-lg-5 fs-4" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                Sarpanah connects breeders, buyers, and equestrian enthusiasts across Pakistan. List your horse by breed and pedigree, browse verified listings, or join the discussion.
              </p>
              <div className="d-flex flex-wrap gap-3 mb-5">
                <Link to="/horses" className="btn btn-warning btn-lg px-4 py-3 fw-bold shadow-lg">
                  <i className="bi bi-shop me-2"></i>Browse Marketplace
                </Link>
                <Link to="/forum" className="btn btn-outline-light btn-lg px-4 py-3 fw-semibold shadow-sm backdrop-blur">
                  <i className="bi bi-chat-quote me-2"></i>Join Discussion
                </Link>
              </div>
            </div>
          </div>

          {/* Stat Strip */}
          <div className="row g-4 mt-2 p-4 rounded-4 bg-dark bg-opacity-75 backdrop-blur border border-warning border-opacity-25 shadow-lg">
            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center">
                <i className="bi bi-trophy display-5 text-warning me-3"></i>
                <div>
                  <span className="display-6 fw-bold text-warning font-monospace d-block">{stats.horses}+</span>
                  <span className="text-light opacity-75 text-uppercase small font-monospace fst-italic">Active Listings</span>
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center">
                <i className="bi bi-bookmarks display-5 text-warning me-3"></i>
                <div>
                  <span className="display-6 fw-bold text-warning font-monospace d-block">{stats.breeds}</span>
                  <span className="text-light opacity-75 text-uppercase small font-monospace fst-italic">Breeds Catalogued</span>
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center">
                <i className="bi bi-chat-left-dots display-5 text-warning me-3"></i>
                <div>
                  <span className="display-6 fw-bold text-warning font-monospace d-block">{stats.topics}</span>
                  <span className="text-light opacity-75 text-uppercase small font-monospace fst-italic">Discussions</span>
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center">
                <i className="bi bi-shield-check display-5 text-warning me-3"></i>
                <div>
                  <span className="fs-3 fw-bold text-warning d-block">Verified</span>
                  <span className="text-light opacity-75 text-uppercase small font-monospace fst-italic">Tent Pegging Hub</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="container py-5">
        {/* Fresh Listings */}
        <section className="mb-5">
          <div className="d-flex justify-content-between align-items-end mb-4 border-bottom pb-3">
            <div>
              <span className="text-uppercase font-monospace text-warning fw-bold small tracking-wider">
                <i className="bi bi-sparkles me-1"></i> Fresh Listings
              </span>
              <h2 className="display-6 fw-bold font-display m-0">
                Recently Added <em className="fst-italic text-success">Horses</em>
              </h2>
            </div>
            <Link to="/horses" className="btn btn-outline-dark btn-sm rounded-pill px-3">
              View All <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {horses.map(h => <HorseCard key={h.id} horse={h} />)}
          </div>
        </section>

        {/* Breed Explorer */}
        <section className="mt-5 pt-3">
          <div className="d-flex justify-content-between align-items-end mb-4 border-bottom pb-3">
            <div>
              <span className="text-uppercase font-monospace text-warning fw-bold small tracking-wider">
                <i className="bi bi-diagram-3 me-1"></i> Pure Bloodlines
              </span>
              <h2 className="display-6 fw-bold font-display m-0">
                Explore by <em className="fst-italic text-warning">Breed</em>
              </h2>
              <p className="text-muted m-0 mt-1 fs-6">From desert-hardened tent pegging horses to imported show jumpers.</p>
            </div>
            <Link to="/breeds" className="btn btn-outline-dark btn-sm rounded-pill px-3">
              All Breeds <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {breeds.map(b => (
              <div key={b.id} className="col">
                <Link to={`/horses?breed=${b.id}`} className="card h-100 text-decoration-none border-0 shadow-sm p-4 rounded-4 transition-all hover-lift">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h3 className="h4 fw-bold font-display text-dark mb-0">{b.name}</h3>
                    <span className="badge bg-warning-subtle text-warning-emphasis font-monospace rounded-pill border border-warning-subtle px-2.5 py-1 small">
                      {b.origin_country}
                    </span>
                  </div>
                  <p className="text-muted small fst-italic mb-3">
                    <i className="bi bi-award text-warning me-1"></i> Known for: {b.known_for}
                  </p>
                  <p className="card-text text-secondary small">
                    {b.description}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
