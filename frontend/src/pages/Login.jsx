import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(username, password)
      navigate(location.state?.from || '/')
    } catch {
      setError('Invalid username or password.')
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = async () => {
    setError('')
    setLoading(true)
    try {
      await login('demo_user', 'sarpanah123')
      navigate(location.state?.from || '/')
    } catch {
      setError('Demo login failed. Did you run the seed data script?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container section">
      <div className="form-card">
        <h2>Welcome back</h2>
        <p style={{color: '#857b6f', marginBottom: 24}}>Log in to manage listings and join discussions.</p>
        {error && <div className="error-banner">{error}</div>}
        
        <button type="button" onClick={handleDemoLogin} className="btn btn-outline btn-block" style={{marginBottom: '20px'}} disabled={loading}>
          {loading ? 'Logging in…' : 'One-Click Demo Login'}
        </button>

        <div style={{display: 'flex', alignItems: 'center', margin: '20px 0'}}>
          <div style={{flex: 1, height: '1px', background: 'var(--line)'}}></div>
          <span style={{padding: '0 10px', fontSize: '0.85rem', color: '#857b6f', textTransform: 'uppercase', letterSpacing: '0.05em'}}>or with credentials</span>
          <div style={{flex: 1, height: '1px', background: 'var(--line)'}}></div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Username</label>
            <input value={username} onChange={e => setUsername(e.target.value)} required />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button className="btn btn-brass btn-block" disabled={loading}>{loading ? 'Logging in…' : 'Log in'}</button>
        </form>
        <p style={{marginTop: 24, fontSize: '0.9rem', color: '#6a6258', textAlign: 'center'}}>
          New here? <Link to="/register" style={{color: 'var(--saddle-tan)', fontWeight: 600}}>Create an account</Link>
        </p>
      </div>
    </div>
  )
}
