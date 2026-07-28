import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import client from '../api/client'

const GENDERS = ['stallion', 'mare', 'gelding', 'colt', 'filly']
const PURPOSES = [
  ['tent_pegging', 'Tent Pegging'], ['racing', 'Racing'], ['show', 'Show / Dressage'],
  ['breeding', 'Breeding'], ['riding', 'Recreational Riding'], ['endurance', 'Endurance'],
  ['polo', 'Polo'], ['other', 'Other'],
]

const empty = {
  name: '', breed: '', gender: 'mare', age_years: '', color: '', height_hands: '',
  purpose: 'riding', price: '', negotiable: true, location: '', pedigree: '',
  description: '', is_vaccinated: false,
}

export default function HorseForm() {
  const { id } = useParams()
  const editing = Boolean(id)
  const navigate = useNavigate()
  const [breeds, setBreeds] = useState([])
  const [form, setForm] = useState(empty)
  const [files, setFiles] = useState([])
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    client.get('/breeds/').then(res => setBreeds(res.data.results))
    if (editing) {
      client.get(`/horses/${id}/`).then(res => {
        const h = res.data
        setForm({
          name: h.name, breed: h.breed, gender: h.gender, age_years: h.age_years,
          color: h.color, height_hands: h.height_hands, purpose: h.purpose, price: h.price,
          negotiable: h.negotiable, location: h.location, pedigree: h.pedigree,
          description: h.description, is_vaccinated: h.is_vaccinated,
        })
      })
    }
  }, [id])

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const data = new FormData()
      Object.entries(form).forEach(([k, v]) => data.append(k, v))
      files.forEach(f => data.append('uploaded_images', f))

      if (editing) {
        await client.patch(`/horses/${id}/`, data, { headers: { 'Content-Type': 'multipart/form-data' } })
        navigate(`/horses/${id}`)
      } else {
        const res = await client.post('/horses/', data, { headers: { 'Content-Type': 'multipart/form-data' } })
        navigate(`/horses/${res.data.id}`)
      }
    } catch (err) {
      setError('Please check the form for errors and try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: '720px' }}>
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
        <div className="card-header py-4 px-4 bg-dark text-light border-bottom border-warning border-3" style={{ background: 'linear-gradient(135deg, #11221A 0%, #1A3528 100%)' }}>
          <h2 className="h3 fw-bold font-display text-warning mb-1">
            {editing ? 'Edit Listing' : 'List a Horse for Sale'}
          </h2>
          <p className="text-light opacity-75 small mb-0 fst-italic">
            Give buyers the details they need: breed, pedigree, and honest condition notes.
          </p>
        </div>

        <div className="card-body p-4 p-md-5 bg-white">
          {error && <div className="alert alert-danger py-2 small mb-4">{error}</div>}

          <form onSubmit={handleSubmit} className="d-grid gap-3">
            <div>
              <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Horse Name</label>
              <input className="form-control form-control-lg fs-6" placeholder="e.g. Sultan-e-Hind" value={form.name} onChange={e => update('name', e.target.value)} required />
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Breed</label>
                <select className="form-select" value={form.breed} onChange={e => update('breed', e.target.value)} required>
                  <option value="">Select breed</option>
                  {breeds.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Gender</label>
                <select className="form-select text-capitalize" value={form.gender} onChange={e => update('gender', e.target.value)}>
                  {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Age (Years)</label>
                <input type="number" min="0" className="form-control" placeholder="e.g. 5" value={form.age_years} onChange={e => update('age_years', e.target.value)} required />
              </div>
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Height (Hands hh)</label>
                <input type="number" step="0.1" className="form-control" placeholder="e.g. 15.2" value={form.height_hands} onChange={e => update('height_hands', e.target.value)} required />
              </div>
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Color</label>
                <input className="form-control" placeholder="e.g. Chestnut / Bay" value={form.color} onChange={e => update('color', e.target.value)} required />
              </div>
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Primary Purpose</label>
                <select className="form-select" value={form.purpose} onChange={e => update('purpose', e.target.value)}>
                  {PURPOSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Price (PKR)</label>
                <input type="number" className="form-control" placeholder="e.g. 2500000" value={form.price} onChange={e => update('price', e.target.value)} required />
              </div>
              <div className="col-md-6">
                <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Location</label>
                <input className="form-control" placeholder="e.g. Lahore / Islamabad" value={form.location} onChange={e => update('location', e.target.value)} required />
              </div>
            </div>

            <div>
              <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Pedigree / Bloodline</label>
              <textarea className="form-control" rows="2" placeholder="Lineage, sire/dam background..." value={form.pedigree} onChange={e => update('pedigree', e.target.value)} />
            </div>

            <div>
              <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Description</label>
              <textarea className="form-control" rows="4" placeholder="Describe temperament, training history, condition..." value={form.description} onChange={e => update('description', e.target.value)} />
            </div>

            <div>
              <label className="form-label text-uppercase font-monospace text-dark fw-bold small">Photos</label>
              <input type="file" className="form-control" accept="image/*" multiple onChange={e => setFiles(Array.from(e.target.files))} />
              <div className="form-text font-monospace small fst-italic">First uploaded photo will be displayed as the main cover photo.</div>
            </div>

            <div className="d-flex flex-column gap-2 mt-2">
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="neg" checked={form.negotiable} onChange={e => update('negotiable', e.target.checked)} />
                <label className="form-check-label text-dark fw-semibold small" htmlFor="neg">Price is negotiable</label>
              </div>
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="vac" checked={form.is_vaccinated} onChange={e => update('is_vaccinated', e.target.checked)} />
                <label className="form-check-label text-dark fw-semibold small" htmlFor="vac">Vaccinated</label>
              </div>
            </div>

            <button className="btn btn-warning btn-lg fw-bold w-100 shadow-sm mt-3" disabled={saving}>
              {saving ? 'Saving…' : editing ? 'Save Changes' : 'Publish Listing'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
