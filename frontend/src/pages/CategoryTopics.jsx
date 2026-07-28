import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import client from '../api/client'
import { useAuth } from '../context/AuthContext'
import { MOCK_TOPICS, MOCK_CATEGORIES } from '../api/mockData'

export default function CategoryTopics() {
  const { slug } = useParams()
  const { user } = useAuth()
  const [category, setCategory] = useState(MOCK_CATEGORIES.find(c => c.slug === slug) || MOCK_CATEGORIES[0])
  const [topics, setTopics] = useState(MOCK_TOPICS)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    client.get(`/forum/categories/${slug}/`)
      .then(res => {
        if (res.data) setCategory(res.data)
      })
      .catch(() => {})
  }, [slug])

  useEffect(() => {
    if (!category?.id) return
    client.get(`/forum/topics/?category=${category.id}`)
      .then(res => {
        if (res.data?.results && res.data.results.length > 0) {
          setTopics(res.data.results)
        }
      })
      .catch(() => {})
  }, [category])

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-end mb-4 border-bottom pb-3">
        <div>
          <span className="text-uppercase font-monospace text-warning fw-bold small tracking-wider">
            {category?.icon || '💬'} Category Topics
          </span>
          <h1 className="display-5 fw-bold font-display m-0">
            {category?.name} <em className="fst-italic text-warning">Discussions</em>
          </h1>
          <p className="text-muted m-0 mt-1 fs-6">{category?.description}</p>
        </div>
        {user && (
          <Link to={`/forum/${slug}/new`} className="btn btn-warning fw-bold rounded-pill px-4 shadow-sm">
            <i className="bi bi-pencil-square me-1"></i> Start New Topic
          </Link>
        )}
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 font-monospace text-muted fst-italic">Loading forum topics…</p>
        </div>
      ) : topics.length === 0 ? (
        <div className="card border-0 shadow-sm p-5 text-center rounded-4">
          <i className="bi bi-chat-dots display-3 text-muted mb-3"></i>
          <h3 className="h4 fw-bold font-display text-dark">No discussions yet</h3>
          <p className="text-muted fst-italic">Be the first to start a conversation in this category!</p>
        </div>
      ) : (
        <div className="list-group shadow-sm rounded-4 overflow-hidden border-0">
          {topics.map(t => (
            <Link to={`/forum/topic/${t.id}`} key={t.id} className="list-group-item list-group-item-action p-4 border-bottom d-flex justify-content-between align-items-center gap-3">
              <div>
                <h4 className="h5 fw-bold text-dark font-display mb-1">
                  {t.is_pinned && <span className="badge bg-warning text-dark me-2 font-monospace"><i className="bi bi-pin-angle me-1"></i>PINNED</span>}
                  {t.title}
                </h4>
                <div className="text-muted small font-monospace">
                  <i className="bi bi-person me-1 text-warning"></i>By <strong className="text-dark">{t.author_username}</strong> &middot; {new Date(t.created_at).toLocaleDateString()}
                </div>
              </div>
              <div className="text-end font-monospace text-muted small">
                <span className="badge bg-light text-dark border px-3 py-2">
                  <i className="bi bi-chat-left-text me-1 text-warning"></i>{t.comment_count} replies &middot; {t.views} views
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
