import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function Departments() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ departmentCode: '', name: '' })

  const load = async () => {
    setLoading(true)
    try { const res = await api.get('/departments'); setData(res.data) }
    catch { toast.error('Failed to load departments') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/departments', form)
      toast.success('Department added')
      setModal(false)
      setForm({ departmentCode: '', name: '' })
      load()
    } catch { toast.error('Failed to add department') }
  }

  const del = async (code) => {
    if (!confirm('Delete this department?')) return
    try { await api.delete(`/departments/${code}`); toast.success('Deleted'); load() }
    catch { toast.error('Delete failed') }
  }

  const columns = [
    { key: 'departmentCode', label: 'Code' },
    { key: 'name', label: 'Name' },
    { key: 'actions', label: '', render: row => (
      <button onClick={() => del(row.departmentCode)} className="btn-danger text-xs py-1 px-3">Delete</button>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Departments"
        subtitle="Manage academic departments"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Add Department</button>}
      />
      <DataTable columns={columns} data={data} loading={loading} />

      {modal && (
        <Modal title="Add Department" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department Code</label>
              <input className="input" required value={form.departmentCode}
                onChange={e => setForm(f => ({ ...f, departmentCode: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input className="input" required value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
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
