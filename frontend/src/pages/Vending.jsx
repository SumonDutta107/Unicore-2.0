import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function Vending() {
  const [machines, setMachines] = useState([])
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('machines')
  const [modal, setModal] = useState(null)
  const [machineForm, setMachineForm] = useState({ location: '', machineType: '', status: 'ACTIVE' })
  const [itemForm, setItemForm] = useState({ itemName: '', price: '' })

  const load = async () => {
    setLoading(true)
    try {
      const [m, i] = await Promise.all([api.get('/vending/machines'), api.get('/vending/items')])
      setMachines(m.data); setItems(i.data)
    } catch { toast.error('Failed to load') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submitMachine = async (e) => {
    e.preventDefault()
    try { await api.post('/vending/machines', machineForm); toast.success('Machine added'); setModal(null); load() }
    catch { toast.error('Failed') }
  }

  const submitItem = async (e) => {
    e.preventDefault()
    try { await api.post('/vending/items', { ...itemForm, price: +itemForm.price }); toast.success('Item added'); setModal(null); load() }
    catch { toast.error('Failed') }
  }

  const machineColumns = [
    { key: 'vendingId', label: 'ID' },
    { key: 'location', label: 'Location' },
    { key: 'machineType', label: 'Type' },
    { key: 'status', label: 'Status', render: r => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{r.status}</span>
    )},
  ]

  const itemColumns = [
    { key: 'itemId', label: 'ID' },
    { key: 'itemName', label: 'Item Name' },
    { key: 'price', label: 'Price', render: r => `৳${r.price}` },
  ]

  return (
    <div className="page-container">
      <PageHeader title="Vending Machines" subtitle="Campus vending machine management"
        action={<button className="btn-primary" onClick={() => setModal(tab)}>{tab === 'machines' ? '+ Add Machine' : '+ Add Item'}</button>} />

      <div className="flex gap-2 mb-5">
        {['machines','items'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${tab === t ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
            {t === 'machines' ? 'Machines' : 'Items'}
          </button>
        ))}
      </div>

      {tab === 'machines'
        ? <DataTable columns={machineColumns} data={machines} loading={loading} />
        : <DataTable columns={itemColumns} data={items} loading={loading} />
      }

      {modal === 'machines' && (
        <Modal title="Add Vending Machine" onClose={() => setModal(null)}>
          <form onSubmit={submitMachine} className="space-y-4">
            {[['location','Location'],['machineType','Machine Type']].map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <input className="input" required value={machineForm[key]} onChange={e => setMachineForm(f => ({ ...f, [key]: e.target.value }))} />
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1">Save</button>
              <button type="button" className="btn-secondary flex-1" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}

      {modal === 'items' && (
        <Modal title="Add Vending Item" onClose={() => setModal(null)}>
          <form onSubmit={submitItem} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
              <input className="input" required value={itemForm.itemName} onChange={e => setItemForm(f => ({ ...f, itemName: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (BDT)</label>
              <input className="input" type="number" required value={itemForm.price} onChange={e => setItemForm(f => ({ ...f, price: e.target.value }))} />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1">Save</button>
              <button type="button" className="btn-secondary flex-1" onClick={() => setModal(null)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
