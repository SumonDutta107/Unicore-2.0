import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function AcademicCalendar() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ startDate: '', endDate: '', eventType: '' })

  const load = async () => {
    setLoading(true)
    try { const res = await api.get('/academic-calendar'); setData(res.data) }
    catch { toast.error('Failed to load') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try { await api.post('/academic-calendar', form); toast.success('Event added'); setModal(false); load() }
    catch { toast.error('Failed to add event') }
  }

  const del = async (id) => {
    if (!confirm('Delete event?')) return
    try { await api.delete(`/academic-calendar/${id}`); toast.success('Deleted'); load() }
    catch { toast.error('Delete failed') }
  }

  const columns = [
    { key: 'academicCalendarId', label: 'ID' },
    { key: 'eventType', label: 'Event' },
    { key: 'startDate', label: 'Start Date' },
    { key: 'endDate', label: 'End Date' },
    { key: 'actions', label: '', render: r => (
      <button onClick={() => del(r.academicCalendarId)} className="btn-danger text-xs py-1 px-3">Delete</button>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader title="Academic Calendar" subtitle="Manage academic events and schedules"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Add Event</button>} />
      <DataTable columns={columns} data={data} loading={loading} />
      {modal && (
        <Modal title="Add Calendar Event" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
              <input className="input" required value={form.eventType} onChange={e => setForm(f => ({ ...f, eventType: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input className="input" type="date" required value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input className="input" type="date" required value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} />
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
