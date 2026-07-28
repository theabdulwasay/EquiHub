import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import client from '../api/client'
import { useAuth } from '../context/AuthContext'

export default function HorseDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [horse, setHorse] = useState(null)
  const [activeImg, setActiveImg] = useState(0)
  const [message, setMessage] = useState('')
  const [phone, setPhone] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const load = () => {
    client.get(`/horses/${id}/`).then(res => setHorse(res.data))
  }

  useEffect(() => { load() }, [id])

  const handleDelete = async () => {
    if (!confirm('Delete this listing? This cannot be undone.')) return
    await client.delete(`/horses/${id}/`)
    navigate('/my-listings')
  }

  const handleInquiry = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await client.post('/inquiries/', { horse: id, message, contact_phone: phone })
      setSent(true)
      setMessage('')
    } catch (err) {
      setError('Could not send your message. Please try again.')
    }
  }

  if (!horse) return (
    <div className="text-center py-5">
      <div className="spinner-border text-warning" role="status" style={{ width: '3rem', height: '3rem' }}>
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3 font-monospace text-muted fst-italic">Loading horse listing details…</p>
    </div>
  )

  const priceFmt = new Intl.NumberFormat('en-PK').format(horse.price)
  const isOwner = user && user.id === horse.owner

  return (
    <div className="container py-5">
      <div className="row g-5">
        {/* Left Column: Gallery & Details */}
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
            <div className="position-relative bg-dark d-flex align-items-center justify-content-center" style={{ minHeight: '380px' }}>
              <img
                className="w-100 h-100 object-fit-cover"
                style={{ maxHeight: '500px' }}
                src={horse.images[activeImg]?.image || 'https://placehold.co/800x600/142720/F3EDE1?text=Sarpanah+Horse'}
                alt={horse.name}
              />
              <span className={`position-absolute top-0 start-0 m-3 badge rounded-pill ${horse.status === 'sold' ? 'bg-danger' : horse.status === 'reserved' ? 'bg-warning text-dark' : 'bg-success'} text-uppercase tracking-wider shadow-sm`}>
                <i className={`bi ${horse.status === 'sold' ? 'bi-x-circle' : 'bi-check-circle'} me-1`}></i>
                {horse.status}
              </span>
            </div>
            {horse.images.length > 1 && (
              <div className="card-footer bg-light d-flex gap-2 p-3 overflow-x-auto">
                {horse.images.map((img, i) => (
                  <img
                    key={img.id}
                    src={img.image}
                    className={`rounded-3 cursor-pointer border ${i === activeImg ? 'border-warning border-3' : 'border-transparent opacity-75'}`}
                    style={{ width: '80px', height: '70px', objectFit: 'cover' }}
                    onClick={() => setActiveImg(i)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
            <h3 className="h4 fw-bold font-display text-dark border-bottom pb-2 mb-3">
              About <em className="fst-italic text-warning">{horse.name}</em>
            </h3>
            <p className="text-secondary leading-relaxed fs-6">{horse.description || 'No description provided for this listing.'}</p>
            
            {horse.pedigree && (
              <div className="mt-4 pt-3 border-top">
                <h4 className="h5 fw-bold font-display text-dark mb-2">
                  <i className="bi bi-diagram-3 text-warning me-2"></i>Bloodline &amp; Pedigree
                </h4>
                <p className="text-secondary leading-relaxed fs-6 font-monospace small bg-light p-3 rounded-3 border">
                  {horse.pedigree}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Spec Panel & Contact */}
        <div className="col-lg-5">
          <div className="card border-0 shadow-lg rounded-4 p-4 sticky-top" style={{ top: '100px', background: '#FFFFFF', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="badge bg-warning-subtle text-warning-emphasis font-monospace border border-warning-subtle rounded-pill px-3 py-1">
                <i className="bi bi-award me-1"></i>{horse.breed_detail?.name}
              </span>
              <span className="text-muted small font-monospace"><i className="bi bi-eye me-1"></i>{horse.views || 0} views</span>
            </div>

            <h1 className="display-6 fw-bold font-display text-dark mb-1">{horse.name}</h1>
            <div className="display-6 fw-bold text-success font-monospace mb-3">
              PKR {priceFmt}
              {horse.negotiable && (
                <span className="fs-6 text-muted ms-2 fst-italic fw-normal">
                  (Negotiable)
                </span>
              )}
            </div>

            {/* Spec Table */}
            <div className="list-group list-group-flush mb-4 rounded-3 border">
              <div className="list-group-item d-flex justify-content-between align-items-center py-2.5">
                <span className="text-muted small"><i className="bi bi-gender-ambiguous me-2 text-warning"></i>Gender</span>
                <strong className="text-dark font-monospace text-capitalize">{horse.gender}</strong>
              </div>
              <div className="list-group-item d-flex justify-content-between align-items-center py-2.5">
                <span className="text-muted small"><i className="bi bi-calendar3 me-2 text-warning"></i>Age</span>
                <strong className="text-dark font-monospace">{horse.age_years} years</strong>
              </div>
              <div className="list-group-item d-flex justify-content-between align-items-center py-2.5">
                <span className="text-muted small"><i className="bi bi-rulers me-2 text-warning"></i>Height</span>
                <strong className="text-dark font-monospace">{horse.height_hands} hh</strong>
              </div>
              <div className="list-group-item d-flex justify-content-between align-items-center py-2.5">
                <span className="text-muted small"><i className="bi bi-palette me-2 text-warning"></i>Color</span>
                <strong className="text-dark font-monospace">{horse.color}</strong>
              </div>
              <div className="list-group-item d-flex justify-content-between align-items-center py-2.5">
                <span className="text-muted small"><i className="bi bi-bullseye me-2 text-warning"></i>Purpose</span>
                <strong className="text-dark font-monospace text-capitalize">{horse.purpose?.replace('_', ' ')}</strong>
              </div>
              <div className="list-group-item d-flex justify-content-between align-items-center py-2.5">
                <span className="text-muted small"><i className="bi bi-geo-alt me-2 text-warning"></i>Location</span>
                <strong className="text-dark font-monospace">{horse.location}</strong>
              </div>
              <div className="list-group-item d-flex justify-content-between align-items-center py-2.5">
                <span className="text-muted small"><i className="bi bi-shield-check me-2 text-warning"></i>Vaccinated</span>
                <strong className={horse.is_vaccinated ? 'text-success font-monospace' : 'text-muted font-monospace'}>
                  {horse.is_vaccinated ? 'Yes ✓' : 'Not Confirmed'}
                </strong>
              </div>
            </div>

            {/* Seller Info */}
            <div className="d-flex align-items-center gap-3 p-3 rounded-3 bg-light border mb-4">
              <div className="rounded-circle bg-warning text-dark font-display fw-bold fs-4 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                {horse.owner_detail?.username?.[0]?.toUpperCase()}
              </div>
              <div>
                <h5 className="h6 fw-bold mb-0 text-dark">{horse.owner_detail?.username}</h5>
                <span className="text-muted small font-monospace fst-italic">
                  <i className="bi bi-geo-alt me-1"></i>{horse.owner_detail?.location || 'Verified Seller'}
                </span>
              </div>
            </div>

            {isOwner ? (
              <div className="d-flex gap-2">
                <Link to={`/horses/${id}/edit`} className="btn btn-outline-dark flex-grow-1 font-monospace fw-bold">
                  <i className="bi bi-pencil me-1"></i> Edit Listing
                </Link>
                <button className="btn btn-outline-danger font-monospace fw-bold" onClick={handleDelete}>
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            ) : user ? (
              sent ? (
                <div className="alert alert-success border-success text-center font-monospace small m-0 py-3">
                  <i className="bi bi-check-circle me-1"></i> Your inquiry has been sent to the seller!
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="d-grid gap-3">
                  <h5 className="h6 fw-bold text-dark mb-0 font-display">Contact Seller</h5>
                  {error && <div className="alert alert-danger py-2 small mb-0">{error}</div>}
                  <textarea className="form-control" rows="3" placeholder="I am interested in this horse. Is it available for viewing?" value={message} onChange={e => setMessage(e.target.value)} required />
                  <input className="form-control" placeholder="Your phone number (optional)" value={phone} onChange={e => setPhone(e.target.value)} />
                  <button className="btn btn-warning fw-bold py-2 shadow-sm">
                    <i className="bi bi-send me-2"></i>Send Inquiry
                  </button>
                </form>
              )
            ) : (
              <Link to="/login" className="btn btn-warning fw-bold w-100 py-2 shadow-sm">
                <i className="bi bi-box-arrow-in-right me-2"></i>Log in to Contact Seller
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
