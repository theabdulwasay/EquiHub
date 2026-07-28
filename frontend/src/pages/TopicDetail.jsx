import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import client from '../api/client'
import { useAuth } from '../context/AuthContext'

export default function TopicDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const [topic, setTopic] = useState(null)
  const [reply, setReply] = useState('')
  const [error, setError] = useState('')
  const [posting, setPosting] = useState(false)

  const load = () => {
    client.get(`/forum/topics/${id}/`).then(res => setTopic(res.data))
  }

  useEffect(() => { load() }, [id])

  const handleReply = async (e) => {
    e.preventDefault()
    setError('')
    setPosting(true)
    try {
      await client.post('/forum/comments/', { topic: id, content: reply })
      setReply('')
      load()
    } catch {
      setError('Could not post your reply. Please try again.')
    } finally {
      setPosting(false)
    }
  }

  if (!topic) return (
    <div className="text-center py-5">
      <div className="spinner-border text-warning" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3 font-monospace text-muted fst-italic">Loading discussion thread…</p>
    </div>
  )

  return (
    <div className="container py-5" style={{ maxWidth: '840px' }}>
      <Link to={`/forum/${topic.category_detail?.slug}`} className="btn btn-sm btn-outline-secondary rounded-pill mb-4 font-monospace">
        <i className="bi bi-arrow-left me-1"></i> Back to {topic.category_detail?.name}
      </Link>

      {/* Main Topic Card */}
      <div className="card border-0 shadow-lg rounded-4 p-4 mb-4" style={{ borderLeft: '5px solid #D4AF37' }}>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge bg-warning-subtle text-warning-emphasis font-monospace border border-warning-subtle rounded-pill">
            {topic.category_detail?.icon} {topic.category_detail?.name}
          </span>
          <span className="text-muted small font-monospace"><i className="bi bi-eye me-1"></i>{topic.views} views</span>
        </div>

        <h1 className="h2 fw-bold font-display text-dark mb-2">
          {topic.is_pinned && <span className="badge bg-warning text-dark me-2 font-monospace"><i className="bi bi-pin-angle me-1"></i>PINNED</span>}
          {topic.title}
        </h1>
        <div className="text-muted small font-monospace border-bottom pb-3 mb-3">
          Posted by <strong className="text-dark">{topic.author_detail?.username}</strong> &middot; {new Date(topic.created_at).toLocaleDateString()}
        </div>

        <div className="card-body p-0 fs-6 text-secondary" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7' }}>
          {topic.content}
        </div>
      </div>

      {/* Replies Header */}
      <h3 className="h4 fw-bold font-display text-dark mb-4 border-bottom pb-2">
        <i className="bi bi-chat-left-text text-warning me-2"></i>
        {topic.comments.length} Repl{topic.comments.length === 1 ? 'y' : 'ies'}
      </h3>

      {/* Reply List */}
      <div className="d-grid gap-3 mb-5">
        {topic.comments.map(c => (
          <div key={c.id} className="card border-0 shadow-sm rounded-4 p-4 bg-light border-start border-3 border-warning">
            <div className="d-flex align-items-center gap-2 mb-2">
              <div className="rounded-circle bg-dark text-warning font-monospace fw-bold small d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                {c.author_detail?.username?.[0]?.toUpperCase()}
              </div>
              <div>
                <strong className="text-dark small font-monospace">{c.author_detail?.username}</strong>
                <span className="text-muted small font-monospace ms-2">&middot; {new Date(c.created_at).toLocaleDateString()}</span>
              </div>
            </div>
            <p className="card-text text-secondary mb-0 small" style={{ whiteSpace: 'pre-wrap' }}>{c.content}</p>
          </div>
        ))}
      </div>

      {/* Reply Form */}
      {user ? (
        <form onSubmit={handleReply} className="card border-0 shadow-sm p-4 rounded-4 bg-white">
          <h4 className="h5 fw-bold font-display text-dark mb-3">Add your reply</h4>
          {error && <div className="alert alert-danger py-2 small">{error}</div>}
          <div className="mb-3">
            <textarea className="form-control" rows="4" placeholder="Write your response here…" value={reply} onChange={e => setReply(e.target.value)} required />
          </div>
          <button className="btn btn-warning fw-bold px-4 rounded-pill shadow-sm" disabled={posting}>
            {posting ? 'Posting…' : 'Post Reply'}
          </button>
        </form>
      ) : (
        <div className="card border-0 shadow-sm p-4 text-center rounded-4 bg-light">
          <p className="text-muted fst-italic mb-3">You must be logged in to participate in community discussions.</p>
          <div>
            <Link to="/login" className="btn btn-warning fw-bold rounded-pill px-4">
              <i className="bi bi-box-arrow-in-right me-1"></i> Log in to Reply
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
