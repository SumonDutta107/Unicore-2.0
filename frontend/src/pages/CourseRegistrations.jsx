import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function CourseRegistrations() {
  const [data, setData] = useState([])
  const [students, setStudents] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ semester: '', registrationDate: '', student: { studentId: '' }, course: { courseId: '' } })

  const load = async () => {
    setLoading(true)
    try {
      const [r, s, c] = await Promise.all([api.get('/course-registrations'), api.get('/students'), api.get('/courses')])
      setData(r.data); setStudents(s.data); setCourses(c.data)
    } catch { toast.error('Failed to load') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/course-registrations', { ...form, semester: +form.semester })
      toast.success('Registration added'); setModal(false); load()
    } catch { toast.error('Failed to register') }
  }

  const columns = [
    { key: 'courseRegId', label: 'ID' },
    { key: 'student', label: 'Student', render: r => r.student?.studentName ?? r.student?.studentId ?? '—' },
    { key: 'course', label: 'Course', render: r => r.course?.name ?? r.course?.courseId ?? '—' },
    { key: 'semester', label: 'Semester' },
    { key: 'registrationDate', label: 'Date' },
  ]

  return (
    <div className="page-container">
      <PageHeader title="Course Registrations" subtitle="Student course enrollment records"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Register</button>} />
      <DataTable columns={columns} data={data} loading={loading} />
      {modal && (
        <Modal title="Register Course" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student</label>
              <select className="input" required value={form.student.studentId}
                onChange={e => setForm(f => ({ ...f, student: { studentId: e.target.value } }))}>
                <option value="">Select student</option>
                {students.map(s => <option key={s.studentId} value={s.studentId}>{s.studentName} ({s.studentId})</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select className="input" required value={form.course.courseId}
                onChange={e => setForm(f => ({ ...f, course: { courseId: e.target.value } }))}>
                <option value="">Select course</option>
                {courses.map(c => <option key={c.courseId} value={c.courseId}>{c.name} ({c.code})</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
              <input className="input" type="number" required value={form.semester} onChange={e => setForm(f => ({ ...f, semester: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Registration Date</label>
              <input className="input" type="date" required value={form.registrationDate} onChange={e => setForm(f => ({ ...f, registrationDate: e.target.value }))} />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1">Register</button>
              <button type="button" className="btn-secondary flex-1" onClick={() => setModal(false)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
