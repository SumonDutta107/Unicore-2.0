import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function HallDues() {
  const [data, setData] = useState([])
  const [halls, setHalls] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ dueType: 'HALL_FEE', session: '', month: '', amount: '', deadline: '', hall: { hallId: '' } })

  const load = async () => {
    setLoading(true)
    try {
      const [d, h] = await Promise.all([api.get('/hall-dues'), api.get('/halls')])
      setData(d.data); setHalls(h.data)
    } catch { toast.error('Failed to load') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/hall-dues', { ...form, amount: +form.amount, hall: { hallId: +form.hall.hallId } })
      toast.success('Due added'); setModal(false); load()
    } catch { toast.error('Failed to add') }
  }

  const columns = [
    { key: 'dueId', label: 'ID' },
    { key: 'hall', label: 'Hall', render: r => r.hall?.name ?? '—' },
    { key: 'dueType', label: 'Type', render: r => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.dueType === 'HALL_FEE' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>{r.dueType}</span>
    )},
    { key: 'session', label: 'Session' },
    { key: 'month', label: 'Month' },
    { key: 'amount', label: 'Amount', render: r => `৳${r.amount}` },
    { key: 'deadline', label: 'Deadline' },
  ]

  return (
    <div className="page-container">
      <PageHeader title="Hall Dues" subtitle="Hall and dining fee management"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Add Due</button>} />
      <DataTable columns={columns} data={data} loading={loading} />
      {modal && (
        <Modal title="Add Hall Due" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hall</label>
              <select className="input" required value={form.hall.hallId}
                onChange={e => setForm(f => ({ ...f, hall: { hallId: e.target.value } }))}>
                <option value="">Select hall</option>
                {halls.map(h => <option key={h.hallId} value={h.hallId}>{h.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select className="input" value={form.dueType} onChange={e => setForm(f => ({ ...f, dueType: e.target.value }))}>
                <option value="HALL_FEE">Hall Fee</option>
                <option value="DINING_FEE">Dining Fee</option>
              </select>
            </div>
            {[['session','Session'],['month','Month'],['amount','Amount (BDT)']].map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <input className="input" required value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
              <input className="input" type="date" required value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} />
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
