import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import PageHeader from '../components/PageHeader'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

const DAYS = ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY']

export default function ClassSchedule() {
  const [data, setData] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ dayOfWeek: '', startTime: '', endTime: '', room: '', course: { courseId: '' } })

  const load = async () => {
    setLoading(true)
    try {
      const [s, c] = await Promise.all([api.get('/class-schedules'), api.get('/courses')])
      setData(s.data); setCourses(c.data)
    } catch { toast.error('Failed to load') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    try { await api.post('/class-schedules', form); toast.success('Schedule added'); setModal(false); load() }
    catch { toast.error('Failed to add') }
  }

  const del = async (id) => {
    if (!confirm('Delete schedule?')) return
    try { await api.delete(`/class-schedules/${id}`); toast.success('Deleted'); load() }
    catch { toast.error('Delete failed') }
  }

  const columns = [
    { key: 'classScheduleId', label: 'ID' },
    { key: 'course', label: 'Course', render: r => r.course?.name ?? '—' },
    { key: 'dayOfWeek', label: 'Day' },
    { key: 'startTime', label: 'Start' },
    { key: 'endTime', label: 'End' },
    { key: 'room', label: 'Room' },
    { key: 'actions', label: '', render: r => (
      <button onClick={() => del(r.classScheduleId)} className="btn-danger text-xs py-1 px-3">Delete</button>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader title="Class Schedule" subtitle="Weekly class timetable"
        action={<button className="btn-primary" onClick={() => setModal(true)}>+ Add Schedule</button>} />
      <DataTable columns={columns} data={data} loading={loading} />
      {modal && (
        <Modal title="Add Class Schedule" onClose={() => setModal(false)}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select className="input" required value={form.course.courseId}
                onChange={e => setForm(f => ({ ...f, course: { courseId: e.target.value } }))}>
                <option value="">Select course</option>
                {courses.map(c => <option key={c.courseId} value={c.courseId}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Day</label>
              <select className="input" required value={form.dayOfWeek} onChange={e => setForm(f => ({ ...f, dayOfWeek: e.target.value }))}>
                <option value="">Select day</option>
                {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                <input className="input" type="time" required value={form.startTime} onChange={e => setForm(f => ({ ...f, startTime: e.target.value }))} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                <input className="input" type="time" required value={form.endTime} onChange={e => setForm(f => ({ ...f, endTime: e.target.value }))} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Room</label>
              <input className="input" required value={form.room} onChange={e => setForm(f => ({ ...f, room: e.target.value }))} />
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
