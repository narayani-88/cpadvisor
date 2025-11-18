import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const LoanApplication = () => {
  const { bankName } = useParams();
  
  const [formData, setFormData] = useState({
    loan_type: 'personal',
    name: '',
    email: '',
    mobile: '',
    pan_no: '',
    aadhar_no: '',
    dob: '',
    gender: '',
    marital_status: '',
    qualification: '',
    occupation: '',
    company_name: '',
    monthly_income: '',
    loan_amount: '',
    state: '',
    city: '',
    pin_code: '',
    address: ''
  });
  
  const [files, setFiles] = useState({
    pan_card: null,
    aadhar_card: null,
    salary_slip: null,
    bank_statement: null
  });
  
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchStates();
    if (bankName) {
      setFormData(prev => ({ ...prev, bank_preference: bankName }));
    }
  }, [bankName]);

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

  const handleFileChange = (e) => {
    const { name, files: fileList } = e.target;
    setFiles(prev => ({
      ...prev,
      [name]: fileList[0]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const submitData = new FormData();
    
    // Append form data
    Object.keys(formData).forEach(key => {
      submitData.append(key, formData[key]);
    });
    
    // Append files
    Object.keys(files).forEach(key => {
      if (files[key]) {
        submitData.append(key, files[key]);
      }
    });

    try {
      await axios.post('/api/loan-application', submitData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setMessage('Loan application submitted successfully! We will contact you soon.');
      // Reset form
      setFormData({
        loan_type: 'personal',
        name: '',
        email: '',
        mobile: '',
        pan_no: '',
        aadhar_no: '',
        dob: '',
        gender: '',
        marital_status: '',
        qualification: '',
        occupation: '',
        company_name: '',
        monthly_income: '',
        loan_amount: '',
        state: '',
        city: '',
        pin_code: '',
        address: ''
      });
      setFiles({
        pan_card: null,
        aadhar_card: null,
        salary_slip: null,
        bank_statement: null
      });
      setCities([]);
    } catch (error) {
      setMessage('Error submitting application. Please try again.');
      console.error('Error:', error);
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
              <h1 data-title-border>Loan Application</h1>
            </div>
            <div className="col-md-4 order-1 order-md-2 align-self-center">
              <ul className="breadcrumb d-block text-md-end">
                <li><a href="/" className="text-white">Home</a></li>
                <li className="active">Loan Application</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <h2 className="font-weight-bold text-8 mt-2 mb-4 text-center">
              Apply for {bankName ? bankName.replace(/-/g, ' ').toUpperCase() : 'Loan'}
            </h2>

            {message && (
              <div className={`alert ${message.includes('Error') ? 'alert-danger' : 'alert-success'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              {/* Loan Type */}
              <div className="row mb-4">
                <div className="col-md-12">
                  <h4 className="mb-3">Loan Type</h4>
                  <div className="form-check form-check-inline">
                    <input 
                      className="form-check-input" 
                      type="radio" 
                      name="loan_type" 
                      id="personal_loan" 
                      value="personal"
                      checked={formData.loan_type === 'personal'}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="personal_loan">
                      Personal Loan
                    </label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input 
                      className="form-check-input" 
                      type="radio" 
                      name="loan_type" 
                      id="business_loan" 
                      value="business"
                      checked={formData.loan_type === 'business'}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="business_loan">
                      Business Loan
                    </label>
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <h4 className="mb-3">Personal Information</h4>
              <div className="row">
                <div className="form-group col-md-6">
                  <label htmlFor="name" className="form-label required">Full Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="name" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="email" className="form-label required">Email</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    id="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="mobile" className="form-label required">Mobile Number</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="mobile" 
                    name="mobile"
                    maxLength="10"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    onKeyPress={numericInput}
                    required
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="dob" className="form-label required">Date of Birth</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    id="dob" 
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="gender" className="form-label required">Gender</label>
                  <select 
                    className="form-control" 
                    id="gender" 
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="marital_status" className="form-label required">Marital Status</label>
                  <select 
                    className="form-control" 
                    id="marital_status" 
                    name="marital_status"
                    value={formData.marital_status}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                  </select>
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="pan_no" className="form-label required">PAN Number</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="pan_no" 
                    name="pan_no"
                    value={formData.pan_no}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="aadhar_no" className="form-label required">Aadhar Number</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="aadhar_no" 
                    name="aadhar_no"
                    maxLength="12"
                    value={formData.aadhar_no}
                    onChange={handleInputChange}
                    onKeyPress={numericInput}
                    required
                  />
                </div>
              </div>

              {/* Professional Information */}
              <h4 className="mb-3 mt-4">Professional Information</h4>
              <div className="row">
                <div className="form-group col-md-6">
                  <label htmlFor="qualification" className="form-label required">Qualification</label>
                  <select 
                    className="form-control" 
                    id="qualification" 
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Qualification</option>
                    <option value="graduate">Graduate</option>
                    <option value="post_graduate">Post Graduate</option>
                    <option value="diploma">Diploma</option>
                    <option value="12th">12th Pass</option>
                    <option value="10th">10th Pass</option>
                  </select>
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="occupation" className="form-label required">Occupation</label>
                  <select 
                    className="form-control" 
                    id="occupation" 
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Occupation</option>
                    <option value="salaried">Salaried</option>
                    <option value="self_employed">Self Employed</option>
                    <option value="business">Business</option>
                    <option value="professional">Professional</option>
                  </select>
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="company_name" className="form-label">Company Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="company_name" 
                    name="company_name"
                    value={formData.company_name}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="monthly_income" className="form-label required">Monthly Income</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="monthly_income" 
                    name="monthly_income"
                    value={formData.monthly_income}
                    onChange={handleInputChange}
                    onKeyPress={numericInput}
                    required
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="loan_amount" className="form-label required">Loan Amount Required</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="loan_amount" 
                    name="loan_amount"
                    value={formData.loan_amount}
                    onChange={handleInputChange}
                    onKeyPress={numericInput}
                    required
                  />
                </div>
              </div>

              {/* Address Information */}
              <h4 className="mb-3 mt-4">Address Information</h4>
              <div className="row">
                <div className="form-group col-md-4">
                  <label htmlFor="state" className="form-label required">State</label>
                  <select 
                    className="form-control" 
                    id="state" 
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select State</option>
                    {states.map(state => (
                      <option key={state.id} value={state.id}>
                        {state.state_name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group col-md-4">
                  <label htmlFor="city" className="form-label required">City</label>
                  <select 
                    className="form-control" 
                    id="city" 
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    disabled={!cities.length}
                  >
                    <option value="">Select City</option>
                    {cities.map(city => (
                      <option key={city.id} value={city.id}>
                        {city.city_name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group col-md-4">
                  <label htmlFor="pin_code" className="form-label required">Pin Code</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="pin_code" 
                    name="pin_code"
                    maxLength="6"
                    value={formData.pin_code}
                    onChange={handleInputChange}
                    onKeyPress={numericInput}
                    required
                  />
                </div>
                
                <div className="form-group col-md-12">
                  <label htmlFor="address" className="form-label required">Full Address</label>
                  <textarea 
                    className="form-control" 
                    id="address" 
                    name="address"
                    rows="3"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>
              </div>

              {/* Document Upload */}
              <h4 className="mb-3 mt-4">Document Upload</h4>
              <div className="row">
                <div className="form-group col-md-6">
                  <label htmlFor="pan_card" className="form-label">PAN Card</label>
                  <input 
                    type="file" 
                    className="form-control" 
                    id="pan_card" 
                    name="pan_card"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleFileChange}
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="aadhar_card" className="form-label">Aadhar Card</label>
                  <input 
                    type="file" 
                    className="form-control" 
                    id="aadhar_card" 
                    name="aadhar_card"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleFileChange}
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="salary_slip" className="form-label">Salary Slip / Income Proof</label>
                  <input 
                    type="file" 
                    className="form-control" 
                    id="salary_slip" 
                    name="salary_slip"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleFileChange}
                  />
                </div>
                
                <div className="form-group col-md-6">
                  <label htmlFor="bank_statement" className="form-label">Bank Statement</label>
                  <input 
                    type="file" 
                    className="form-control" 
                    id="bank_statement" 
                    name="bank_statement"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleFileChange}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="row mt-4">
                <div className="col-md-12 text-center">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg"
                    disabled={loading}
                  >
                    {loading ? 'Submitting Application...' : 'Submit Application'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanApplication;
