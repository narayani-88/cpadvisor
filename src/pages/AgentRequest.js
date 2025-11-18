import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AgentRequest = () => {
  const [formData, setFormData] = useState({
    name: '',
    contact_no: '',
    email_id: '',
    pan_no: '',
    state: '',
    city: '',
    pin_code: '',
    message: ''
  });
  
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchStates();
  }, []);

  const fetchStates = async () => {
    try {
      const response = await axios.get('/api/states');
      setStates(response.data);
    } catch (error) {
      console.error('Error fetching states:', error);
    }
  };

  const fetchCities = async (stateId) => {
    try {
      const response = await axios.get(`/api/cities/${stateId}`);
      setCities(response.data);
    } catch (error) {
      console.error('Error fetching cities:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'state') {
      setCities([]);
      setFormData(prev => ({ ...prev, city: '' }));
      if (value) {
        fetchCities(value);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post('/api/agent-request', formData);
      if (response.data.success) {
        setMessage('Agent request submitted successfully! We will contact you soon.');
        setFormData({
          name: '',
          contact_no: '',
          email_id: '',
          pan_no: '',
          state: '',
          city: '',
          pin_code: '',
          message: ''
        });
        setCities([]);
      } else {
        setMessage(response.data.message || 'Error submitting request. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting agent request:', error);
      if (error.response) {
        // Server responded with error
        const errorMsg = error.response.data?.error || error.response.data?.message || 'Server error occurred';
        setMessage(`Error: ${errorMsg}. Please check your connection and try again.`);
      } else if (error.request) {
        // Request was made but no response received
        setMessage('Unable to connect to server. Please make sure the backend is running and try again.');
      } else {
        // Something else happened
        setMessage('An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const numericInput = (e) => {
    const char = String.fromCharCode(e.which);
    if (!/[0-9]/.test(char)) {
      e.preventDefault();
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="page-header page-header-classic page-header-sm">
        <div className="container">
          <div className="row">
            <div className="col-md-8 order-2 order-md-1 align-self-center p-static">
              <h1 data-title-border>Apply To Become Agent</h1>
            </div>
            <div className="col-md-4 order-1 order-md-2 align-self-center">
              <ul className="breadcrumb d-block text-md-end">
                <li><a href="/" className="text-white">Home</a></li>
                <li className="active">Become Agent</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <div className="container">
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <h2 className="font-weight-bold text-8 mt-2 mb-0 appear-animation" data-appear-animation="maskUp">
              To Become Agent
            </h2>
            <p className="mb-4 appear-animation" data-appear-animation="fadeInUpShorter">
              Unlock your financial potential with us.
            </p>

            {message && (
              <div className={`alert ${message.includes('Error') || message.includes('Unable') || message.includes('unexpected') ? 'alert-danger' : 'alert-success'}`}>
                {message}
              </div>
            )}

            <form 
              className="contact-form appear-animation mt-5" 
              data-appear-animation="fadeInUpShorter" 
              data-appear-animation-delay="200"
              onSubmit={handleSubmit}
            >
              <div className="row">
                <div className="form-group col-lg-6">
                  <label htmlFor="name" className="form-label mb-1 text-2 required">Name</label>
                  <input 
                    placeholder="Enter Name" 
                    className="form-control text-3 h-auto py-2" 
                    id="name" 
                    name="name" 
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="contact_no" className="form-label mb-1 text-2 required">Contact No.</label>
                  <input 
                    placeholder="Enter Contact No." 
                    className="form-control text-3 h-auto py-2" 
                    id="contact_no" 
                    maxLength="10" 
                    name="contact_no" 
                    type="text"
                    value={formData.contact_no}
                    onChange={handleInputChange}
                    onKeyPress={numericInput}
                    required
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="email_id" className="form-label mb-1 text-2">Email ID</label>
                  <input 
                    placeholder="Enter Email ID" 
                    className="form-control text-3 h-auto py-2" 
                    id="email_id" 
                    name="email_id" 
                    type="email"
                    value={formData.email_id}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="pan_no" className="form-label mb-1 text-2 required">PAN No.</label>
                  <input 
                    placeholder="Enter PAN No." 
                    className="form-control text-3 h-auto py-2" 
                    id="pan_no" 
                    name="pan_no" 
                    type="text"
                    value={formData.pan_no}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group col-md-4">
                  <label htmlFor="state" className="required">State</label>
                  <select 
                    name="state" 
                    className="form-control text-3 h-auto py-2" 
                    id="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Choose State</option>
                    {states.map(state => (
                      <option key={state.id} value={state.id}>
                        {state.state_name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group col-md-4">
                  <label htmlFor="city" className="required">City</label>
                  <select 
                    name="city" 
                    className="form-control text-3 h-auto py-2" 
                    id="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    disabled={!cities.length}
                  >
                    <option value="">Choose City</option>
                    {cities.map(city => (
                      <option key={city.id} value={city.id}>
                        {city.city_name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group col-md-4">
                  <label htmlFor="pin_code" className="form-label mb-1 text-2 required">Pin Code</label>
                  <input 
                    placeholder="Enter Pin Code" 
                    className="form-control text-3 h-auto py-2" 
                    id="pin_code" 
                    name="pin_code" 
                    type="text"
                    maxLength="6"
                    value={formData.pin_code}
                    onChange={handleInputChange}
                    onKeyPress={numericInput}
                    required
                  />
                </div>
                
                <div className="form-group col-md-12">
                  <label htmlFor="message" className="form-label mb-1 text-2">Message</label>
                  <textarea 
                    placeholder="Enter your message" 
                    className="form-control text-3 h-auto py-2" 
                    id="message" 
                    name="message" 
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>
                
                <div className="form-group col-md-12">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-modern mt-3"
                    disabled={loading}
                  >
                    {loading ? 'Submitting...' : 'Submit Request'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <section className="section bg-light mt-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Why Become Our Agent?</h2>
              <p className="lead">Join our network and unlock unlimited earning potential</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <i className="fas fa-money-bill-wave fa-3x text-primary mb-3"></i>
                  <h4>High Commission</h4>
                  <p>Earn attractive commissions on every successful loan application</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <i className="fas fa-users fa-3x text-primary mb-3"></i>
                  <h4>Training & Support</h4>
                  <p>Comprehensive training and ongoing support from our expert team</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <i className="fas fa-chart-line fa-3x text-primary mb-3"></i>
                  <h4>Growth Opportunities</h4>
                  <p>Multiple growth opportunities and career advancement paths</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AgentRequest;
