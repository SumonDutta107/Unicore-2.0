import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import Departments from './pages/Departments'
import Courses from './pages/Courses'
import CourseRegistrations from './pages/CourseRegistrations'
import Halls from './pages/Halls'
import HallDues from './pages/HallDues'
import Wallet from './pages/Wallet'
import LibraryFines from './pages/LibraryFines'
import WashingSlots from './pages/WashingSlots'
import Vending from './pages/Vending'
import AcademicCalendar from './pages/AcademicCalendar'
import ExamRoutine from './pages/ExamRoutine'
import ClassSchedule from './pages/ClassSchedule'
import Login from './pages/Login'
import Register from './pages/Register'
import VerifyEmail from './pages/VerifyEmail'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'

function PublicOnlyRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  if (user) return <Navigate to="/dashboard" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      {/* Public auth routes */}
      <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
      <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/forgot-password" element={<PublicOnlyRoute><ForgotPassword /></PublicOnlyRoute>} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Protected app routes */}
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="departments" element={<Departments />} />
        <Route path="courses" element={<Courses />} />
        <Route path="course-registrations" element={<CourseRegistrations />} />
        <Route path="halls" element={<Halls />} />
        <Route path="hall-dues" element={<HallDues />} />
        <Route path="wallet" element={<Wallet />} />
        <Route path="library-fines" element={<LibraryFines />} />
        <Route path="washing-slots" element={<WashingSlots />} />
        <Route path="vending" element={<Vending />} />
        <Route path="academic-calendar" element={<AcademicCalendar />} />
        <Route path="exam-routine" element={<ExamRoutine />} />
        <Route path="class-schedule" element={<ClassSchedule />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
