import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function Halls() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ name: '', capacity: '' })

  const load = async () => {
    setLoading(true)
    try { const res = await api.get('/halls'); setData(res.data) }
    catch { toast.error('Failed to load halls') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/halls', { ...form, capacity: +form.capacity })
      toast.success('Hall added'); setModal(false); setForm({ name: '', capacity: '' }); load()
    } catch { toast.error('Failed to add hall') }
  }

  const del = async (id) => {
    if (!confirm('Delete hall?')) return
    try { await api.delete(`/halls/${id}`); toast.success('Deleted'); load() }
    catch { toast.error('Delete failed') }
  }

  const columns = [
    { key: 'hallId', label: 'ID' },
    { key: 'name', label: 'Hall Name' },
    { key: 'capacity', label: 'Capacity' },
    { key: 'actions', label: '', render: r => (
      <button onClick={() => del(r.hallId)} className="btn-danger text-xs py-1 px-3">Delete</button>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader title="Halls" subtitle="Residential hall management"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Add Hall</button>} />
      <DataTable columns={columns} data={data} loading={loading} />
      {modal && (
        <Modal title="Add Hall" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hall Name</label>
              <input className="input" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
              <input className="input" type="number" required value={form.capacity} onChange={e => setForm(f => ({ ...f, capacity: e.target.value }))} />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1">Save</button>
              <button type="button" className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
