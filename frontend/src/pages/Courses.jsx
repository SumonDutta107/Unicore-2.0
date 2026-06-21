import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function Courses() {
  const [data, setData] = useState([])
  const [depts, setDepts] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ code: '', name: '', credits: '', semester: '', slot: '', department: { departmentCode: '' } })

  const load = async () => {
    setLoading(true)
    try {
      const [c, d] = await Promise.all([api.get('/courses'), api.get('/departments')])
      setData(c.data); setDepts(d.data)
    } catch { toast.error('Failed to load') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/courses', { ...form, credits: +form.credits, semester: +form.semester })
      toast.success('Course added'); setModal(false); load()
    } catch { toast.error('Failed to add course') }
  }

  const del = async (id) => {
    if (!confirm('Delete course?')) return
    try { await api.delete(`/courses/${id}`); toast.success('Deleted'); load() }
    catch { toast.error('Delete failed') }
  }

  const columns = [
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Course Name' },
    { key: 'credits', label: 'Credits' },
    { key: 'semester', label: 'Semester' },
    { key: 'slot', label: 'Slot' },
    { key: 'dept', label: 'Department', render: r => r.department?.name ?? '—' },
    { key: 'actions', label: '', render: r => (
      <button onClick={() => del(r.courseId)} className="btn-danger text-xs py-1 px-3">Delete</button>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Courses"
        subtitle="Manage department courses"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Add Course</button>}
      />
      <DataTable columns={columns} data={data} loading={loading} />

      {modal && (
        <Modal title="Add Course" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            {[['code','Course Code'],['name','Course Name'],['credits','Credits'],['semester','Semester'],['slot','Slot']].map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <input className="input" required={key !== 'slot'} value={form[key]}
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
