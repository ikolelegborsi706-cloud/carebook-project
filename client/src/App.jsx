
import './App.css'
import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import ResetPassword from './pages/ResetPassword'
import DoctorProfile from './pages/DoctorProfile'
import ForgotPassword from './pages/ForgotPassword'
import HomePage from './pages/Home'
import { AdminAppointments, AdminDoctors, AdminOverview, AdminPayments, AdminUsers } from './pages/Dashboards/AdminDashboard'
import  { DoctorEarnings, DoctorOverview, DoctorProfilePage, DoctorSchedule } from './pages/Dashboards/DoctorDashboard'
import DashboardLayout from './pages/Dashboards/layout/DashboardLayout'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from "./components/protectedRoute"
import "./App.css";
import { PatientAppointments, PatientNotes, PatientOverview, PatientPayments } from './pages/Dashboards/PatientDashboard'
import Doctors from './pages/Doctors'
import PaymentReturn from './pages/PaymentReturn'
import Receipt from './pages/Receipt'

function DashboardRedirect() {
  const { user } = useAuth();
  return <Navigate to={`/${user.role}`} replace />;
}

function PublicLayout() {
  return (
    <>
      <Header />
      <main className="container">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function App() {


  return (
    <>

      <Routes>
        {/* {wrap public pages with the shared Header and Footer components} */}
        <Route element={<PublicLayout />}>
          <Route path='/' element={<HomePage />} />
          <Route path='/doctors' element={<Doctors />} />
          <Route path='/doctors/:id' element={<DoctorProfile />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/reset-password/:token' element={<ResetPassword />} />

          {/* {Requires sign-in, then redirects the to thier role dashboard} */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardRedirect />} />
          </Route>
          {/* {Restricts payment return and receipts to sign-in patients.} */}
          <Route element={<ProtectedRoute roles={['patient']} />}>
              <Route path='/payment/return' element={<PaymentReturn />} />
            <Route path='/payment/receipt/:id' element={<Receipt />} />
          </Route>
          <Route path='*' element={<NotFound />} />
        </Route>


        {/* { Retricts all doctor dashboard pasges to users with the doctor role. } */}
        <Route element={<ProtectedRoute role={['patient']} />}>
          <Route path='/patient' element={<DashboardLayout role='patient' />}>

          <Route index element={<PatientOverview />} />
          <Route path="appointments" element={<PatientAppointments />} />
          <Route path="notes" element={<PatientNotes />} />
          <Route path="payments" element={<PatientPayments />} />
          </Route>
        </Route>

        {/* { Retricts all doctor dashboard pasges to users with the doctor role. } */}
        <Route element={<ProtectedRoute role={['doctor']} />}>
          <Route path='/doctor' element={<DashboardLayout role='doctor' />}>
           <Route index element={<DoctorOverview />} />
          <Route path="schedule" element={<DoctorSchedule />} />
          <Route path="profile" element={<DoctorProfilePage />} />
          <Route path="earnings" element={<DoctorEarnings />} />

          </Route>
        </Route>
        {/* { Retricts all doctor dashboard pasges to users with the doctor role. } */}
        <Route element={<ProtectedRoute roles={['admin']} />}>
          <Route path='/admin' element={<DashboardLayout role='admin' />}>
          {/* shows the admin dashboard overview */}
          <Route index element={<AdminOverview/>} />
          {/* let the admin review and manage doctor accounts */}
          <Route path='doctors' element={<AdminDoctors />} />
          {/* { let's the admin manage user accounts} */}
          <Route path='users' element={<AdminUsers />} />
          {/* {let's the admin review and manage appointments} */}
          <Route path='appointments' element={<AdminAppointments />} />
          {/* {let's the admin review and manage payments}  */}
          <Route path='payments' element={<AdminPayments />} />
          </Route>
          </Route>
      </Routes>




    </>
  )
}

export default App
