import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-auto border-top border-warning border-3" style={{ background: 'linear-gradient(180deg, #11221A 0%, #0A1410 100%)' }}>
      <div className="container">
        <div className="row g-4 mb-4">
          <div className="col-lg-5 col-md-6">
            <h4 className="fw-bold font-display text-warning mb-3 d-flex align-items-center">
              <i className="bi bi-shield-shaded me-2"></i> Sarpanah
            </h4>
            <p className="text-light opacity-75 small leading-relaxed pe-lg-4">
              Sarpanah is Pakistan&apos;s premier online marketplace &amp; community hub for horse breeders, tent pegging clubs, derby racers, and equestrian lovers.
            </p>
            <div className="d-flex gap-3 mt-3 fs-5 text-warning opacity-88">
              <i className="bi bi-facebook hover-opacity cursor-pointer"></i>
              <i className="bi bi-instagram hover-opacity cursor-pointer"></i>
              <i className="bi bi-youtube hover-opacity cursor-pointer"></i>
              <i className="bi bi-whatsapp hover-opacity cursor-pointer"></i>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-6">
            <h5 className="h6 text-uppercase text-warning font-monospace fw-bold mb-3 tracking-wider">Navigation</h5>
            <ul className="list-unstyled small d-grid gap-2 text-light opacity-75">
              <li><Link to="/horses" className="text-decoration-none text-reset hover-warning"><i className="bi bi-chevron-right small text-warning me-1"></i> Marketplace</Link></li>
              <li><Link to="/breeds" className="text-decoration-none text-reset hover-warning"><i className="bi bi-chevron-right small text-warning me-1"></i> Breed Catalog</Link></li>
              <li><Link to="/forum" className="text-decoration-none text-reset hover-warning"><i className="bi bi-chevron-right small text-warning me-1"></i> Community Forum</Link></li>
              <li><Link to="/login" className="text-decoration-none text-reset hover-warning"><i className="bi bi-chevron-right small text-warning me-1"></i> Demo Login</Link></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-12">
            <h5 className="h6 text-uppercase text-warning font-monospace fw-bold mb-3 tracking-wider">Equestrian Heritage</h5>
            <p className="text-light opacity-75 small">
              Dedicated to preserving traditional Marwari bloodlines, tent pegging sportsmanship, and horse breeding excellence across Pakistan.
            </p>
            <div className="p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-10 mt-3">
              <span className="badge bg-warning text-dark me-2">Verified</span>
              <span className="small text-light opacity-88 fst-italic">Built for riders, breeders &amp; tent pegging champions.</span>
            </div>
          </div>
        </div>
        <hr className="border-secondary opacity-25" />
        <div className="d-flex flex-wrap justify-content-between align-items-center small text-light opacity-50">
          <p className="m-0">&copy; {new Date().getFullYear()} Sarpanah Equestrian Platform. All rights reserved.</p>
          <span className="font-monospace fst-italic text-warning">From Marwari to Thoroughbred 🐴</span>
        </div>
      </div>
    </footer>
  )
}
