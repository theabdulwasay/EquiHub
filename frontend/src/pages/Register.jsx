import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: '', email: '', password: '', password2: '',
    first_name: '', last_name: '', phone_number: '', location: '', is_seller: false,
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register(form)
      navigate('/')
    } catch (err) {
      const data = err.response?.data
      setError(data ? Object.values(data).flat().join(' ') : 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: '640px' }}>
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
        <div className="card-header py-4 px-4 bg-dark text-light border-bottom border-warning border-3" style={{ background: 'linear-gradient(135deg, #11221A 0%, #1A3528 100%)' }}>
          <h2 className="h3 fw-bold font-display text-warning mb-1">Create Account</h2>
          <p className="text-light opacity-75 small mb-0 fst-italic">List horses, contact sellers, and join community discussions.</p>
        </div>

        <div className="card-body p-4 p-md-5 bg-white">
          {error && <div className="alert alert-danger py-2 small mb-4">{error}</div>}

          <form onSubmit={handleSubmit} className="d-grid gap-3">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">First Name</label>
                <input className="form-control" value={form.first_name} onChange={e => update('first_name', e.target.value)} />
              </div>
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Last Name</label>
                <input className="form-control" value={form.last_name} onChange={e => update('last_name', e.target.value)} />
              </div>
            </div>

            <div>
              <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Username</label>
              <input className="form-control" value={form.username} onChange={e => update('username', e.target.value)} required />
            </div>

            <div>
              <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Email Address</label>
              <input type="email" className="form-control" value={form.email} onChange={e => update('email', e.target.value)} required />
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Phone</label>
                <input className="form-control" value={form.phone_number} onChange={e => update('phone_number', e.target.value)} />
              </div>
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Location</label>
                <input className="form-control" value={form.location} onChange={e => update('location', e.target.value)} />
              </div>
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Password</label>
                <input type="password" className="form-control" value={form.password} onChange={e => update('password', e.target.value)} required />
              </div>
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Confirm Password</label>
                <input type="password" className="form-control" value={form.password2} onChange={e => update('password2', e.target.value)} required />
              </div>
            </div>

            <div className="form-check mt-2">
              <input type="checkbox" className="form-check-input" id="seller" checked={form.is_seller} onChange={e => update('is_seller', e.target.checked)} />
              <label className="form-check-label text-dark fw-semibold small" htmlFor="seller">I'm registering as a horse seller / breeder</label>
            </div>

            <button className="btn btn-warning btn-lg fw-bold w-100 shadow-sm mt-3" disabled={loading}>
              {loading ? 'Creating account…' : 'Create Free Account'}
            </button>
          </form>

          <p className="text-center mt-4 mb-0 small text-muted font-monospace">
            Already have an account? <Link to="/login" className="text-warning fw-bold text-decoration-none">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
