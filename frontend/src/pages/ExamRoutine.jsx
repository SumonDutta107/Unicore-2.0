import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

export default function ExamRoutine() {
  const [data, setData] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ examDate: '', startTime: '', roomNo: '', course: { courseId: '' } })

  const load = async () => {
    setLoading(true)
    try {
      const [e, c] = await Promise.all([api.get('/exam-routines'), api.get('/courses')])
      setData(e.data); setCourses(c.data)
    } catch { toast.error('Failed to load') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try { await api.post('/exam-routines', form); toast.success('Exam added'); setModal(false); load() }
    catch { toast.error('Failed to add') }
  }

  const del = async (id) => {
    if (!confirm('Delete exam?')) return
    try { await api.delete(`/exam-routines/${id}`); toast.success('Deleted'); load() }
    catch { toast.error('Delete failed') }
  }

  const columns = [
    { key: 'examId', label: 'ID' },
    { key: 'course', label: 'Course', render: r => r.course?.name ?? r.course?.courseId ?? '—' },
    { key: 'examDate', label: 'Date' },
    { key: 'startTime', label: 'Time' },
    { key: 'roomNo', label: 'Room' },
    { key: 'actions', label: '', render: r => (
      <button onClick={() => del(r.examId)} className="btn-danger text-xs py-1 px-3">Delete</button>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader title="Exam Routine" subtitle="Schedule and view exam timetables"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Add Exam</button>} />
      <DataTable columns={columns} data={data} loading={loading} />
      {modal && (
        <Modal title="Add Exam" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select className="input" required value={form.course.courseId}
                onChange={e => setForm(f => ({ ...f, course: { courseId: e.target.value } }))}>
                <option value="">Select course</option>
                {courses.map(c => <option key={c.courseId} value={c.courseId}>{c.name} ({c.code})</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Exam Date</label>
              <input className="input" type="date" required value={form.examDate} onChange={e => setForm(f => ({ ...f, examDate: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
              <input className="input" type="time" required value={form.startTime} onChange={e => setForm(f => ({ ...f, startTime: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Room No.</label>
              <input className="input" required value={form.roomNo} onChange={e => setForm(f => ({ ...f, roomNo: e.target.value }))} />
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
