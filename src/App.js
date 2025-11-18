import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import PersonalLoan from './pages/PersonalLoan';
import BusinessLoan from './pages/BusinessLoan';
import BankPartners from './pages/BankPartners';
import AgentRequest from './pages/AgentRequest';
import LoanApplication from './pages/LoanApplication';
import Login from './pages/Login';
import Blogs from './pages/Blogs';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main" role="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/personel-loan" element={<PersonalLoan />} />
            <Route path="/business-loan" element={<BusinessLoan />} />
            <Route path="/bank-partners" element={<BankPartners />} />
            <Route path="/agent-request" element={<AgentRequest />} />
            <Route path="/loan-application" element={<LoanApplication />} />
            <Route path="/loan-application/:bankName" element={<LoanApplication />} />
            <Route path="/login" element={<Login />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
