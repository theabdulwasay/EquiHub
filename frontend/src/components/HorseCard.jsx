import { Link } from 'react-router-dom'

export default function HorseCard({ horse }) {
  const priceFmt = new Intl.NumberFormat('en-PK').format(horse.price)
  return (
    <div className="col">
      <Link to={`/horses/${horse.id}`} className="card h-100 shadow-sm border-0 transition-all hover-shadow overflow-hidden text-decoration-none">
        <div className="position-relative overflow-hidden bg-light" style={{ height: '220px' }}>
          {horse.primary_image ? (
            <img src={horse.primary_image} className="card-img-top w-100 h-100 object-fit-cover" alt={horse.name} />
          ) : (
            <div className="w-100 h-100 d-flex align-items-center justify-content-center bg-gradient text-muted" style={{ background: 'linear-gradient(135deg, #142720 0%, #1F3B2C 100%)' }}>
              <i className="bi bi-person-workspace display-4 text-warning opacity-75"></i>
            </div>
          )}
          <span className={`position-absolute top-0 start-0 m-3 badge rounded-pill ${horse.status === 'sold' ? 'bg-danger' : horse.status === 'reserved' ? 'bg-warning text-dark' : 'bg-success'} text-uppercase tracking-wider shadow-sm`}>
            <i className={`bi ${horse.status === 'sold' ? 'bi-x-circle' : 'bi-check-circle'} me-1`}></i>
            {horse.status}
          </span>
        </div>
        <div className="card-body d-flex flex-column p-4">
          <div className="d-flex justify-content-between align-items-start mb-1">
            <h3 className="h4 card-title fw-bold text-dark mb-0 font-display">
              {horse.name}
            </h3>
          </div>
          <p className="text-secondary small font-monospace mb-3 text-uppercase fst-italic">
            <i className="bi bi-award me-1 text-warning"></i>
            {horse.breed_name}
          </p>
          <div className="d-flex flex-wrap gap-2 mb-4 small">
            <span className="badge bg-light text-dark border px-2 py-1"><i className="bi bi-gender-ambiguous me-1"></i>{horse.gender}</span>
            <span className="badge bg-light text-dark border px-2 py-1"><i className="bi bi-calendar3 me-1"></i>{horse.age_years} yrs</span>
            <span className="badge bg-light text-dark border px-2 py-1"><i className="bi bi-rulers me-1"></i>{horse.height_hands} hh</span>
            <span className="badge bg-light text-dark border px-2 py-1"><i className="bi bi-geo-alt me-1"></i>{horse.location}</span>
          </div>
          <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
            <div>
              <span className="text-muted small d-block">Price</span>
              <span className="fs-5 fw-bold text-success font-monospace">
                PKR {priceFmt}
              </span>
            </div>
            {horse.negotiable && (
              <span className="badge bg-light text-muted border fst-italic">
                <i className="bi bi-tag me-1"></i>Negotiable
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  )
}
