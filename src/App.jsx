import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AlumniDirectory from "./pages/AlumniDirectory";
import AlumniProfile from "./pages/AlumniProfile";
import EditProfile from "./pages/EditProfile";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Jobs from "./pages/Jobs";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail";
import Feedback from "./pages/Feedback";
import Donation from "./pages/Donation";

// Admin Pages
import ManageUsers from "./pages/Admin/ManageUsers";
import ManageEvents from "./pages/Admin/ManageEvents";
import ManageJobs from "./pages/Admin/ManageJobs";
import ManageNews from "./pages/Admin/ManageNews";
import ManageDonations from "./pages/Admin/ManageDonations";
import ManageFeedback from "./pages/Admin/ManageFeedback";
import Reports from "./pages/Admin/Reports";
import Settings from "./pages/Admin/Settings";
import ManageAlumni from "./pages/Admin/ManageAlumni";

// Auth Pages
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";

import { AuthProvider } from "./context/AuthContext";
import { AppProvider } from "./context/AppContext";

import "./assets/css/styles.css";
import Dashboard from "./pages/admin/Dashboard";

function AppContent() {
  const location = useLocation();

  // Pages where we do NOT want Navbar and Footer
// Update the hideNavFooterPaths array to include all admin routes
const hideNavFooterPaths = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/admin/dashboard",
  "/admin/manage-alumni",
  "/admin/manage-users",
  "/admin/manage-events", 
  "/admin/manage-jobs",
  "/admin/manage-news",
  "/admin/manage-donations",
  "/admin/manage-feedback",
  "/admin/reports",
  "/admin/settings"
];

// Or more efficiently using startsWith for all admin routes
const hideNavFooter = hideNavFooterPaths.some(path => location.pathname.startsWith(path)) || 
                      location.pathname.startsWith('/admin/');

  return (
    <div className="app-container">
      {location.pathname.startsWith('/admin/') ? <Header /> : !hideNavFooter && <Navbar />}

      <main style={{ padding: "20px" }}>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/alumni-directory" element={<AlumniDirectory />} />
          <Route path="/alumni/:id" element={<AlumniProfile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/donation" element={<Donation />} />

          {/* Admin Pages */}
          <Route path="/admin/dashboard" element={<Dashboard />} />
          {/* <Route path="/admin/managealumni" element={<ManageAlumni />} />
          <Route path="/admin/manageusers" element={<ManageUsers />} /> */}
          <Route path="/admin/manageevents" element={<ManageEvents />} />
          <Route path="/admin/managejobs" element={<ManageJobs />} />
          <Route path="/admin/managenews" element={<ManageNews />} />
          <Route path="/admin/managedonations" element={<ManageDonations />} />
          <Route path="/admin/managefeedback" element={<ManageFeedback />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/admin/settings" element={<Settings />} />

          {/* Auth Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Routes>
      </main>

      {!hideNavFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppProvider>
          <ToastContainer 
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
          <AppContent />
        </AppProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
