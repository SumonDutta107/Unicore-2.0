import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function WashingSlots() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ slotDate: '', slotTime: '', washingMachine: { machineId: '' } })

  const load = async () => {
    setLoading(true)
    try { const res = await api.get('/washing-slots'); setData(res.data) }
    catch { toast.error('Failed to load slots') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/washing-slots', form)
      toast.success('Slot added'); setModal(false); load()
    } catch { toast.error('Failed to add slot') }
  }

  const book = async (id) => {
    try { await api.patch(`/washing-slots/${id}/book`); toast.success('Slot booked'); load() }
    catch { toast.error('Booking failed') }
  }

  const columns = [
    { key: 'slotId', label: 'ID' },
    { key: 'machine', label: 'Machine', render: r => r.washingMachine?.label ?? r.washingMachine?.machineId ?? '—' },
    { key: 'slotDate', label: 'Date' },
    { key: 'slotTime', label: 'Time' },
    { key: 'status', label: 'Status', render: r => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.status === 'AVAILABLE' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{r.status}</span>
    )},
    { key: 'actions', label: '', render: r => (
      r.status === 'AVAILABLE' && <button onClick={() => book(r.slotId)} className="btn-primary text-xs py-1 px-3">Book</button>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader title="Washing Slots" subtitle="Book washing machine time slots"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Add Slot</button>} />
      <DataTable columns={columns} data={data} loading={loading} />
      {modal && (
        <Modal title="Add Washing Slot" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Machine ID</label>
              <input className="input" required value={form.washingMachine.machineId}
                onChange={e => setForm(f => ({ ...f, washingMachine: { machineId: e.target.value } }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input className="input" type="date" required value={form.slotDate}
                onChange={e => setForm(f => ({ ...f, slotDate: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input className="input" type="time" required value={form.slotTime}
                onChange={e => setForm(f => ({ ...f, slotTime: e.target.value }))} />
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
