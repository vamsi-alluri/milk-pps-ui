import { useState } from 'react'
import './App.css'


// App.js (Main Entry Point)
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from 'src/utils/AuthContext';

// Public Pages:
import Unauthorized from 'src/pages/unauthorized';
import NotFound from 'src/pages/NotFound';

import Home from 'src/pages/Home';
import Products from 'src/pages/Products';
import Contact from 'src/pages/Contact';

// Private Pages:
import Login from 'src/pages/Login';
import Dashboard from 'src/pages/Dashboard';
import Procurement from 'src/pages/Procurement';
import ManageVendor from './components/procurement/ManageVendor';
import ProcurementManagement from './components/ProcurementManagement';
import AddUser from 'src/pages/AddUser';
import Administration from 'src/pages/Administration';
import ProfileSettings from 'src/pages/ProfileSettings';

// Helper Pages for dev:
import DevAuthBypass from 'src/pages/DevAuthBypass';

// Components:
import Navbar from 'src/components/Navbar';
import Footer from 'src/components/Footer';



import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div className='pad-body-contents'>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Unauthorized" element={<Unauthorized />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/Dashboard" element={<Dashboard />} />
            <Route path="/Procurement" element={<Procurement />} />
            <Route path="Manage" element={<ProcurementManagement />} />
            <Route path="Manage/Vendors" element={<ManageVendor />} />
            <Route path="/AddUser" element={<AddUser />} />
            <Route path="/Administration" element={<Administration />} />
            <Route path="/dev-auth" element={<DevAuthBypass />} />
            <Route path="/Profile" element={<ProfileSettings />} />
            <Route path="/Procurement/Manage" element={<ProcurementManagement />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App
