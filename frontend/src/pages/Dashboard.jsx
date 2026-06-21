import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

/* ─── Inline icon helper ─────────────────────────────────────────── */
const Ic = ({ children, className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
)

/* ─── Stat card ──────────────────────────────────────────────────── */
function StatCard({ label, value, icon, iconBg, iconColor, border }) {
  return (
    <div className={`bg-white rounded-xl border border-slate-100 shadow-card p-5 border-t-[3px] ${border}`}>
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${iconBg}`}>
        <span className={iconColor}>{icon}</span>
      </div>
      <p className="text-2xl font-semibold text-slate-900 font-mono leading-tight">
        {value ?? <span className="inline-block w-10 h-6 bg-slate-100 rounded-md animate-pulse" />}
      </p>
      <p className="text-xs text-slate-400 mt-1">{label}</p>
    </div>
  )
}

/* ─── Quick-access module card ───────────────────────────────────── */
function ModuleCard({ label, desc, icon, iconBg, iconColor, to }) {
  const navigate = useNavigate()
  return (
    <button
      onClick={() => navigate(to)}
      className="bg-white rounded-xl border border-slate-100 shadow-card p-4 text-left
                 hover:shadow-card-hover hover:border-primary-200 transition-all duration-200
                 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-1"
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${iconBg} transition-transform duration-200 group-hover:scale-110`}>
        <span className={iconColor}>{icon}</span>
      </div>
      <p className="text-sm font-medium text-slate-800 leading-tight">{label}</p>
      <p className="text-xs text-slate-400 mt-0.5 leading-snug">{desc}</p>
    </button>
  )
}

/* ─── Main ───────────────────────────────────────────────────────── */
export default function Dashboard() {
  const [counts, setCounts] = useState({})

  useEffect(() => {
    const fetchAll = async () => {
      const [students, departments, courses, halls, fines, calendar] = await Promise.allSettled([
        api.get('/students'),
        api.get('/departments'),
        api.get('/courses'),
        api.get('/halls'),
        api.get('/library-fines'),
        api.get('/academic-calendar'),
      ])
      setCounts({
        students:    students.status    === 'fulfilled' ? students.value.data.length    : '?',
        departments: departments.status === 'fulfilled' ? departments.value.data.length : '?',
        courses:     courses.status     === 'fulfilled' ? courses.value.data.length     : '?',
        halls:       halls.status       === 'fulfilled' ? halls.value.data.length       : '?',
        fines:       fines.status       === 'fulfilled' ? fines.value.data.length       : '?',
        events:      calendar.status    === 'fulfilled' ? calendar.value.data.length    : '?',
      })
    }
    fetchAll()
  }, [])

  const stats = [
    {
      key: 'students', label: 'Total Students',
      border: 'border-t-violet-500',
      iconBg: 'bg-violet-50', iconColor: 'text-violet-600',
      icon: <Ic><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/></Ic>,
    },
    {
      key: 'departments', label: 'Departments',
      border: 'border-t-blue-500',
      iconBg: 'bg-blue-50', iconColor: 'text-blue-600',
      icon: <Ic><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/></Ic>,
    },
    {
      key: 'courses', label: 'Courses',
      border: 'border-t-indigo-500',
      iconBg: 'bg-indigo-50', iconColor: 'text-indigo-600',
      icon: <Ic><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></Ic>,
    },
    {
      key: 'halls', label: 'Residential Halls',
      border: 'border-t-emerald-500',
      iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600',
      icon: <Ic><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></Ic>,
    },
    {
      key: 'fines', label: 'Library Fines',
      border: 'border-t-red-500',
      iconBg: 'bg-red-50', iconColor: 'text-red-600',
      icon: <Ic><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/><line x1="9" y1="10" x2="15" y2="10"/></Ic>,
    },
    {
      key: 'events', label: 'Calendar Events',
      border: 'border-t-orange-500',
      iconBg: 'bg-orange-50', iconColor: 'text-orange-600',
      icon: <Ic><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></Ic>,
    },
  ]

  const modules = [
    { label: 'Students', desc: 'Enrolled student records', to: '/students', iconBg: 'bg-violet-50', iconColor: 'text-violet-600',
      icon: <Ic className="w-4 h-4"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/></Ic> },
    { label: 'Departments', desc: 'Academic departments', to: '/departments', iconBg: 'bg-blue-50', iconColor: 'text-blue-600',
      icon: <Ic className="w-4 h-4"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/></Ic> },
    { label: 'Courses', desc: 'Course catalogue', to: '/courses', iconBg: 'bg-indigo-50', iconColor: 'text-indigo-600',
      icon: <Ic className="w-4 h-4"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></Ic> },
    { label: 'Registrations', desc: 'Course sign-ups', to: '/course-registrations', iconBg: 'bg-teal-50', iconColor: 'text-teal-600',
      icon: <Ic className="w-4 h-4"><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4M12 16h4"/></Ic> },
    { label: 'Class Schedule', desc: 'Weekly timetable', to: '/class-schedule', iconBg: 'bg-cyan-50', iconColor: 'text-cyan-600',
      icon: <Ic className="w-4 h-4"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></Ic> },
    { label: 'Exam Routine', desc: 'Examination schedule', to: '/exam-routine', iconBg: 'bg-amber-50', iconColor: 'text-amber-600',
      icon: <Ic className="w-4 h-4"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></Ic> },
    { label: 'Hall Dues', desc: 'Residential dues tracker', to: '/hall-dues', iconBg: 'bg-rose-50', iconColor: 'text-rose-600',
      icon: <Ic className="w-4 h-4"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/></Ic> },
    { label: 'Washing Slots', desc: 'Laundry booking', to: '/washing-slots', iconBg: 'bg-sky-50', iconColor: 'text-sky-600',
      icon: <Ic className="w-4 h-4"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></Ic> },
    { label: 'Wallet', desc: 'MyCampus digital wallet', to: '/wallet', iconBg: 'bg-purple-50', iconColor: 'text-purple-600',
      icon: <Ic className="w-4 h-4"><path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/><path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/></Ic> },
    { label: 'Library Fines', desc: 'Fine management', to: '/library-fines', iconBg: 'bg-red-50', iconColor: 'text-red-600',
      icon: <Ic className="w-4 h-4"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/><line x1="9" y1="10" x2="15" y2="10"/></Ic> },
    { label: 'Academic Calendar', desc: 'Events & important dates', to: '/academic-calendar', iconBg: 'bg-orange-50', iconColor: 'text-orange-600',
      icon: <Ic className="w-4 h-4"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h.01M12 14h.01M16 14h.01"/></Ic> },
    { label: 'Vending Machines', desc: 'Campus vending', to: '/vending', iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600',
      icon: <Ic className="w-4 h-4"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></Ic> },
  ]

  return (
    <div className="page-container max-w-6xl">
      {/* Hero banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#1e1b4b] via-[#2d2470] to-[#4c1d95]
                      p-5 sm:p-7 mb-6 sm:mb-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #a78bfa 0%, transparent 60%)' }} />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <span className="px-2.5 py-0.5 rounded-full bg-violet-400/20 text-violet-300
                             text-[11px] font-medium border border-violet-400/20">
              CUET · CSE 2023–24
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-semibold text-white tracking-tight leading-snug">
            Welcome to Unicore
          </h1>
          <p className="text-white/50 text-xs sm:text-sm mt-1">
            All-in-One Campus Management Platform — Chittagong University of Engineering &amp; Technology
          </p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
        {stats.map(s => (
          <StatCard
            key={s.key}
            label={s.label}
            value={counts[s.key]}
            icon={s.icon}
            iconBg={s.iconBg}
            iconColor={s.iconColor}
            border={s.border}
          />
        ))}
      </div>

      {/* Quick access */}
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700">Quick Access</h3>
        <span className="text-xs text-slate-400">{modules.length} modules</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
        {modules.map(m => (
          <ModuleCard key={m.to} {...m} />
        ))}
      </div>
    </div>
  )
}
