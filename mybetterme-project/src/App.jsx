import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Privacy from './pages/PrivacyP';
import SignIn from './pages/Login';
import SignUp from './pages/SignUp';
import MyAccount from './pages/ClientAccount';
import Dashboard from './pages/ClientDashboard';
import Navbar from './components/Navbar'; 
import Footer from './components/Footer'; 
import ProtectedRoute from './components/ProtectedRoutes'; 

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/privacy" element={<Privacy />} />

        <Route
          path="/myAccount"
          element={
            <ProtectedRoute>
              <MyAccount />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
