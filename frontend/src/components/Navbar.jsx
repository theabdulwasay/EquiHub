import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top shadow" style={{ background: 'linear-gradient(135deg, #11221A 0%, #1A3528 100%)', borderBottom: '2px solid rgba(212, 175, 55, 0.4)' }}>
      <div className="container py-1">
        <Link to="/" className="navbar-brand fw-bold font-display fs-3 text-warning d-flex align-items-center me-4">
          <i className="bi bi-shield-shaded me-2 fs-2 text-warning"></i>
          Sarpanah <span className="text-light fs-6 ms-2 fst-italic font-monospace fw-normal opacity-75 d-none d-sm-inline">Equestrian</span>
        </Link>
        <button 
          className="navbar-toggler border-warning text-warning" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarMain"
          aria-controls="navbarMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 font-monospace">
            <li className="nav-item">
              <NavLink to="/horses" className={({isActive}) => `nav-link px-3 ${isActive ? 'active fw-bold text-warning border-bottom border-warning' : 'text-light opacity-88'}`}>
                <i className="bi bi-shop me-1"></i> Marketplace
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/breeds" className={({isActive}) => `nav-link px-3 ${isActive ? 'active fw-bold text-warning border-bottom border-warning' : 'text-light opacity-88'}`}>
                <i className="bi bi-award me-1"></i> Breeds
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/forum" className={({isActive}) => `nav-link px-3 ${isActive ? 'active fw-bold text-warning border-bottom border-warning' : 'text-light opacity-88'}`}>
                <i className="bi bi-chat-left-text me-1"></i> Community
              </NavLink>
            </li>
            {user && (
              <>
                <li className="nav-item">
                  <NavLink to="/horses/new" className={({isActive}) => `nav-link px-3 ${isActive ? 'active fw-bold text-warning border-bottom border-warning' : 'text-light opacity-88'}`}>
                    <i className="bi bi-plus-circle me-1"></i> Sell Horse
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/my-listings" className={({isActive}) => `nav-link px-3 ${isActive ? 'active fw-bold text-warning border-bottom border-warning' : 'text-light opacity-88'}`}>
                    <i className="bi bi-card-list me-1"></i> My Listings
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2 mt-3 mt-lg-0">
            {user ? (
              <div className="d-flex align-items-center gap-3 bg-white bg-opacity-10 px-3 py-1 rounded-pill border border-white border-opacity-10">
                <span className="text-light small font-monospace">
                  <i className="bi bi-person-circle me-1 text-warning"></i>
                  <span className="fst-italic me-1">Hi,</span> <strong className="text-warning">{user.first_name || user.username}</strong>
                </span>
                <button className="btn btn-outline-warning btn-sm rounded-pill px-3" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right me-1"></i> Log out
                </button>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link to="/login" className="btn btn-outline-light btn-sm rounded-pill px-3 fw-semibold">
                  <i className="bi bi-box-arrow-in-right me-1"></i> Log in
                </Link>
                <Link to="/register" className="btn btn-warning btn-sm rounded-pill px-4 fw-bold shadow-sm">
                  <i className="bi bi-person-plus me-1"></i> Join Free
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
