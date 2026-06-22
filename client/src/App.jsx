import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Home from './pages/auth/Home';
import About from './pages/auth/About';
import PublicCompetitions from './pages/auth/Competitions';
import Athletes from './pages/auth/Athletes';
import AthleteDetails from './pages/auth/AthleteDetails';
import Coaches from './pages/auth/coaches';
import Achievements from './pages/auth/achievements';
import Contact from './pages/auth/contact';
import NotFound from './pages/auth/NotFound';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import VerifyOTP from './pages/auth/VerifyOTP';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import RegistrationForm from './pages/registration/RegistrationForm';
import Dashboard from './pages/Dashboard';
import MyCompetitions from './pages/Competitions';
import MyCertificates from './pages/MyCertificates';
import VerifyCertificate from './pages/VerifyCertificate';
import ProtectedRoute from './components/ProtectedRoute';

// Admin Imports
import AdminLayout from './admin/AdminLayout';
import DashboardHome from './admin/DashboardHome';
import ManageCompetitions from './admin/ManageCompetitions';
import ManageCoaches from './admin/ManageCoaches';
import ManageAthletes from './admin/ManageAthletes';
import ManagePayments from './admin/ManagePayments';

function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/competitions" element={<PublicCompetitions />} />
          <Route path="/athletes" element={<Athletes />} />
          <Route path="/athletes/:id" element={<AthleteDetails />} />
          <Route path="/coaches" element={<Coaches />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/verify-certificate/:id" element={<VerifyCertificate />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Regular User Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/registration" element={<RegistrationForm />} />
          <Route path="/my-competitions" element={<MyCompetitions />} />
          <Route path="/my-certificates" element={<MyCertificates />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="competitions" element={<ManageCompetitions />} />
            <Route path="coaches" element={<ManageCoaches />} />
            <Route path="athletes" element={<ManageAthletes />} />
            <Route path="payments" element={<ManagePayments />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
