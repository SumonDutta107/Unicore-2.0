import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function Wallet() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [topupModal, setTopupModal] = useState(null)
  const [amount, setAmount] = useState('')

  const load = async () => {
    setLoading(true)
    try { const res = await api.get('/wallets'); setData(res.data) }
    catch { toast.error('Failed to load wallets') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const topup = async (e) => {
    e.preventDefault()
    try {
      await api.patch(`/wallets/${topupModal.walletId}/topup?amount=${amount}`)
      toast.success('Wallet topped up'); setTopupModal(null); setAmount(''); load()
    } catch { toast.error('Top-up failed') }
  }

  const columns = [
    { key: 'walletId', label: 'Wallet ID' },
    { key: 'student', label: 'Student', render: r => r.student?.studentName ?? r.student?.studentId ?? '—' },
    { key: 'balance', label: 'Balance', render: r => <span className="font-semibold text-green-600">৳{r.balance}</span> },
    { key: 'lastUpdated', label: 'Last Updated', render: r => r.lastUpdated ? new Date(r.lastUpdated).toLocaleDateString() : '—' },
    { key: 'actions', label: '', render: r => (
      <button onClick={() => setTopupModal(r)} className="btn-primary text-xs py-1 px-3">Top Up</button>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader title="MyCampus Wallet" subtitle="Student digital wallet management" />
      <DataTable columns={columns} data={data} loading={loading} />
      {topupModal && (
        <Modal title={`Top Up — ${topupModal.student?.studentName ?? topupModal.student?.studentId}`} onClose={() => setTopupModal(null)}>
          <form onSubmit={topup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount (BDT)</label>
              <input className="input" type="number" min="1" required value={amount} onChange={e => setAmount(e.target.value)} />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1">Add Funds</button>
              <button type="button" className="btn-secondary flex-1" onClick={() => setTopupModal(null)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
