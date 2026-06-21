import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function LibraryFines() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ amount: '', issueDate: '', student: { studentId: '' } })

  const load = async () => {
    setLoading(true)
    try { const res = await api.get('/library-fines'); setData(res.data) }
    catch { toast.error('Failed to load') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/library-fines', { ...form, amount: +form.amount })
      toast.success('Fine added'); setModal(false); load()
    } catch { toast.error('Failed to add fine') }
  }

  const pay = async (id) => {
    try { await api.patch(`/library-fines/${id}/pay`); toast.success('Marked as paid'); load() }
    catch { toast.error('Failed to update') }
  }

  const columns = [
    { key: 'fineId', label: 'ID' },
    { key: 'student', label: 'Student', render: r => r.student?.studentName ?? r.student?.studentId ?? '—' },
    { key: 'amount', label: 'Amount (BDT)', render: r => `৳${r.amount}` },
    { key: 'status', label: 'Status', render: r => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{r.status}</span>
    )},
    { key: 'issueDate', label: 'Issue Date' },
    { key: 'submissionDate', label: 'Paid On' },
    { key: 'actions', label: '', render: r => (
      r.status !== 'PAID' && <button onClick={() => pay(r.fineId)} className="btn-primary text-xs py-1 px-3">Mark Paid</button>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader title="Library Fines" subtitle="Track and manage library fines"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Add Fine</button>} />
      <DataTable columns={columns} data={data} loading={loading} />
      {modal && (
        <Modal title="Add Library Fine" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
              <input className="input" required value={form.student.studentId}
                onChange={e => setForm(f => ({ ...f, student: { studentId: e.target.value } }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount (BDT)</label>
              <input className="input" type="number" required value={form.amount}
                onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
              <input className="input" type="date" required value={form.issueDate}
                onChange={e => setForm(f => ({ ...f, issueDate: e.target.value }))} />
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
