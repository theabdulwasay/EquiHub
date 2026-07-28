import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import client from '../api/client'

export default function NewTopic() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [category, setCategory] = useState(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    client.get(`/forum/categories/${slug}/`).then(res => setCategory(res.data))
  }, [slug])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!category) return
    setError('')
    setSaving(true)
    try {
      const res = await client.post('/forum/topics/', { category: category.id, title, content })
      navigate(`/forum/topic/${res.data.id}`)
    } catch {
      setError('Could not create the topic. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: '640px' }}>
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
        <div className="card-header py-4 px-4 bg-dark text-light border-bottom border-warning border-3" style={{ background: 'linear-gradient(135deg, #11221A 0%, #1A3528 100%)' }}>
          <h2 className="h3 fw-bold font-display text-warning mb-1">
            New Topic in <em className="fst-italic">{category?.name}</em>
          </h2>
          <p className="text-light opacity-75 small mb-0 font-monospace">Ask a question or start a discussion with breeders and riders.</p>
        </div>

        <div className="card-body p-4 p-md-5 bg-white">
          {error && <div className="alert alert-danger py-2 small mb-4">{error}</div>}

          <form onSubmit={handleSubmit} className="d-grid gap-3">
            <div>
              <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Topic Title</label>
              <input className="form-control form-control-lg fs-6" placeholder="e.g. Best horseshoeing practices for tent pegging?" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>

            <div>
              <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Discussion Post</label>
              <textarea className="form-control" rows="7" placeholder="Write the details of your question or discussion..." value={content} onChange={e => setContent(e.target.value)} required />
            </div>

            <button className="btn btn-warning btn-lg fw-bold w-100 shadow-sm mt-3" disabled={saving}>
              {saving ? 'Posting…' : 'Publish Discussion Topic'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
