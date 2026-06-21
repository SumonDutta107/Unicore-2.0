import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function Students() {
  const [data, setData] = useState([])
  const [depts, setDepts] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ studentId: '', studentName: '', studentEmail: '', sessionYear: '', department: { departmentCode: '' } })

  const load = async () => {
    setLoading(true)
    try {
      const [s, d] = await Promise.all([api.get('/students'), api.get('/departments')])
      setData(s.data); setDepts(d.data)
    } catch { toast.error('Failed to load') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/students', form)
      toast.success('Student added')
      setModal(false)
      load()
    } catch { toast.error('Failed to add student') }
  }

  const del = async (id) => {
    if (!confirm('Delete student?')) return
    try { await api.delete(`/students/${id}`); toast.success('Deleted'); load() }
    catch { toast.error('Delete failed') }
  }

  const columns = [
    { key: 'studentId', label: 'ID' },
    { key: 'studentName', label: 'Name' },
    { key: 'studentEmail', label: 'Email' },
    { key: 'sessionYear', label: 'Session' },
    { key: 'dept', label: 'Department', render: r => r.department?.name ?? '—' },
    { key: 'actions', label: '', render: r => (
      <button onClick={() => del(r.studentId)} className="btn-danger text-xs py-1 px-3">Delete</button>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Students"
        subtitle="Manage enrolled students"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Add Student</button>}
      />
      <DataTable columns={columns} data={data} loading={loading} />

      {modal && (
        <Modal title="Add Student" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            {[['studentId','Student ID'],['studentName','Full Name'],['studentEmail','Email'],['sessionYear','Session Year']].map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <input className="input" required value={form[key]}
                  onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
              <select className="input" required value={form.department.departmentCode}
                onChange={e => setForm(f => ({ ...f, department: { departmentCode: e.target.value } }))}>
                <option value="">Select department</option>
                {depts.map(d => <option key={d.departmentCode} value={d.departmentCode}>{d.name}</option>)}
              </select>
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
