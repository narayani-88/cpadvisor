import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_ENDPOINTS } from '../config/api';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post(API_ENDPOINTS.LOGIN, formData);
      
      if (response.data.success) {
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(response.data.user));
        setMessage('Login successful! Redirecting...');
        
        // Redirect to admin panel or dashboard
        setTimeout(() => {
          navigate('/admin/dashboard');
        }, 1500);
      } else {
        setMessage('Invalid credentials. Please try again.');
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        setMessage('Invalid username or password.');
      } else {
        setMessage('Login failed. Please try again.');
      }
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="page-header page-header-classic page-header-sm">
        <div className="container">
          <div className="row">
            <div className="col-md-8 order-2 order-md-1 align-self-center p-static">
              <h1 data-title-border>Login</h1>
            </div>
            <div className="col-md-4 order-1 order-md-2 align-self-center">
              <ul className="breadcrumb d-block text-md-end">
                <li><a href="/" className="text-white">Home</a></li>
                <li className="active">Login</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Login Form */}
      <section className="section bg-light">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8">
              <div className="card shadow-lg border-0">
                <div className="card-header bg-primary text-white text-center py-4">
                  <h3 className="mb-0">Admin Login</h3>
                  <p className="mb-0 opacity-75">Access your admin dashboard</p>
                </div>
                <div className="card-body p-5">
                  {message && (
                    <div className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-danger'}`}>
                      {message}
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="form-group mb-4">
                      <label htmlFor="username" className="form-label required">
                        <i className="fas fa-user me-2"></i>Username
                      </label>
                      <input 
                        type="text" 
                        className="form-control form-control-lg" 
                        id="username" 
                        name="username"
                        placeholder="Enter your username"
                        value={formData.username}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div className="form-group mb-4">
                      <label htmlFor="password" className="form-label required">
                        <i className="fas fa-lock me-2"></i>Password
                      </label>
                      <input 
                        type="password" 
                        className="form-control form-control-lg" 
                        id="password" 
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div className="form-group mb-4">
                      <div className="form-check">
                        <input 
                          className="form-check-input" 
                          type="checkbox" 
                          id="remember_me"
                        />
                        <label className="form-check-label" htmlFor="remember_me">
                          Remember me
                        </label>
                      </div>
                    </div>
                    
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-lg w-100"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Logging in...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-sign-in-alt me-2"></i>
                          Login
                        </>
                      )}
                    </button>
                  </form>
                  
                  <div className="text-center mt-4">
                    <button type="button" className="btn btn-link text-decoration-none p-0">
                      <i className="fas fa-key me-1"></i>Forgot Password?
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Additional Info */}
              <div className="text-center mt-4">
                <div className="card border-0 bg-transparent">
                  <div className="card-body">
                    <h5 className="text-muted mb-3">Need Help?</h5>
                    <p className="text-muted mb-3">
                      If you're having trouble accessing your account, please contact our support team.
                    </p>
                    <div className="row text-center">
                      <div className="col-md-6 mb-3">
                        <i className="fas fa-phone fa-2x text-primary mb-2"></i>
                        <p className="mb-0">
                          <strong>Call Us</strong><br />
                          <a href="tel:+919016182256" className="text-decoration-none">
                            (+91) 9016182256
                          </a>
                        </p>
                      </div>
                      <div className="col-md-6 mb-3">
                        <i className="fas fa-envelope fa-2x text-primary mb-2"></i>
                        <p className="mb-0">
                          <strong>Email Us</strong><br />
                          <a href="mailto:support@cpadvisordigital.in" className="text-decoration-none">
                            support@cpadvisordigital.in
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Notice */}
      <section className="section bg-dark text-white">
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <div className="d-flex align-items-center">
                <i className="fas fa-shield-alt fa-2x text-warning me-3"></i>
                <div>
                  <h6 className="mb-1">Secure Login</h6>
                  <p className="mb-0 opacity-75">
                    Your login credentials are encrypted and secure. We never store your password in plain text.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 text-lg-end">
              <small className="opacity-75">
                <i className="fas fa-lock me-1"></i>
                SSL Encrypted Connection
              </small>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
