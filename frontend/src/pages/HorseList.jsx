import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import client from '../api/client'
import HorseCard from '../components/HorseCard'
import { MOCK_HORSES, MOCK_BREEDS } from '../api/mockData'

const GENDERS = ['stallion', 'mare', 'gelding', 'colt', 'filly']
const PURPOSES = [
  ['tent_pegging', 'Tent Pegging'], ['racing', 'Racing'], ['show', 'Show / Dressage'],
  ['breeding', 'Breeding'], ['riding', 'Recreational Riding'], ['endurance', 'Endurance'],
  ['polo', 'Polo'], ['other', 'Other'],
]

export default function HorseList() {
  const [params, setParams] = useSearchParams()
  const [horses, setHorses] = useState(MOCK_HORSES)
  const [breeds, setBreeds] = useState(MOCK_BREEDS)
  const [loading, setLoading] = useState(false)
  const [count, setCount] = useState(MOCK_HORSES.length)

  useEffect(() => {
    client.get('/breeds/')
      .then(res => {
        if (res.data?.results && res.data.results.length > 0) setBreeds(res.data.results)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!params.toString()) {
      setHorses(MOCK_HORSES)
      setCount(MOCK_HORSES.length)
      return
    }
    setLoading(true)
    client.get(`/horses/?${params.toString()}`)
      .then(res => {
        if (res.data?.results) {
          setHorses(res.data.results)
          setCount(res.data.count)
        }
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [params])

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-end mb-4 border-bottom pb-3">
        <div>
          <span className="text-uppercase font-monospace text-warning fw-bold small tracking-wider">
            <i className="bi bi-shop me-1"></i> Marketplace Catalog
          </span>
          <h1 className="display-5 fw-bold font-display m-0">
            Horses <em className="fst-italic text-warning">For Sale</em>
          </h1>
          <p className="text-muted m-0 mt-1 font-monospace small">
            <span className="badge bg-success-subtle text-success-emphasis border border-success-subtle me-2">{count}</span>
            active listing{count !== 1 && 's'} available
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="card border-0 shadow-sm p-4 rounded-4 mb-5 bg-gradient" style={{ background: '#FDFBF7', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
        <div className="row g-3 align-items-center">
          <div className="col-md-3 col-sm-6">
            <div className="input-group">
              <span className="input-group-text bg-white text-warning"><i className="bi bi-award"></i></span>
              <select className="form-select border-start-0" value={params.get('breed') || ''} onChange={e => updateParam('breed', e.target.value)}>
                <option value="">All Breeds</option>
                {breeds.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="input-group">
              <span className="input-group-text bg-white text-warning"><i className="bi bi-gender-ambiguous"></i></span>
              <select className="form-select border-start-0" value={params.get('gender') || ''} onChange={e => updateParam('gender', e.target.value)}>
                <option value="">Any Gender</option>
                {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="input-group">
              <span className="input-group-text bg-white text-warning"><i className="bi bi-bullseye"></i></span>
              <select className="form-select border-start-0" value={params.get('purpose') || ''} onChange={e => updateParam('purpose', e.target.value)}>
                <option value="">Any Purpose</option>
                {PURPOSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="input-group">
              <span className="input-group-text bg-white text-warning"><i className="bi bi-geo-alt"></i></span>
              <input className="form-control border-start-0" placeholder="Location (e.g. Lahore)" value={params.get('location') || ''} onChange={e => updateParam('location', e.target.value)} />
            </div>
          </div>
          <div className="col-md-4 col-sm-6">
            <div className="input-group">
              <span className="input-group-text bg-white text-warning"><i className="bi bi-tag"></i></span>
              <input type="number" className="form-control border-start-0" placeholder="Min Price (PKR)" value={params.get('min_price') || ''} onChange={e => updateParam('min_price', e.target.value)} />
              <input type="number" className="form-control" placeholder="Max Price" value={params.get('max_price') || ''} onChange={e => updateParam('max_price', e.target.value)} />
            </div>
          </div>
          <div className="col-md-4 col-sm-6">
            <div className="input-group">
              <span className="input-group-text bg-white text-warning"><i className="bi bi-sort-down"></i></span>
              <select className="form-select border-start-0" value={params.get('ordering') || ''} onChange={e => updateParam('ordering', e.target.value)}>
                <option value="">Newest First</option>
                <option value="price">Price: Low to High</option>
                <option value="-price">Price: High to Low</option>
              </select>
            </div>
          </div>
          <div className="col-md-4 col-sm-12 d-flex gap-2">
            {params.toString() && (
              <button className="btn btn-outline-danger w-100 rounded-3" onClick={() => setParams({})}>
                <i className="bi bi-x-circle me-1"></i> Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-warning" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 font-monospace text-muted fst-italic">Fetching marketplace listings…</p>
        </div>
      ) : horses.length === 0 ? (
        <div className="card border-0 shadow-sm p-5 text-center rounded-4">
          <i className="bi bi-search display-3 text-muted mb-3"></i>
          <h3 className="h4 fw-bold font-display text-dark">No horses match these filters</h3>
          <p className="text-muted fst-italic">Try adjusting your filters or search keywords.</p>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {horses.map(h => <HorseCard key={h.id} horse={h} />)}
        </div>
      )}
    </div>
  )
}
