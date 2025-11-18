import React from 'react';
import { Link } from 'react-router-dom';
import LoanCalculator from '../components/LoanCalculator';

const PersonalLoan = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="page-header page-header-classic page-header-sm">
        <div className="container">
          <div className="row">
            <div className="col-md-8 order-2 order-md-1 align-self-center p-static">
              <h1 data-title-border>Personal Loan</h1>
            </div>
            <div className="col-md-4 order-1 order-md-2 align-self-center">
              <ul className="breadcrumb d-block text-md-end">
                <li><Link to="/" className="text-white">Home</Link></li>
                <li className="active">Personal Loan</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="section bg-white">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="appear-animation" data-appear-animation="fadeInLeftShorter">
                <h2 className="font-weight-bold text-8 mb-4">
                  Unlock Your Dreams: <span className="text-primary">Personal Loans Tailored to You</span>
                </h2>
                <p className="lead mb-4">
                  Get instant personal loans with competitive interest rates starting from 10.75% per annum. 
                  Quick approval, minimal documentation, and flexible repayment options.
                </p>
                <div className="row mb-4">
                  <div className="col-6">
                    <div className="d-flex align-items-center mb-3">
                      <i className="fas fa-check-circle text-success fa-lg me-3"></i>
                      <span>Instant Approval</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="fas fa-check-circle text-success fa-lg me-3"></i>
                      <span>No Collateral Required</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center mb-3">
                      <i className="fas fa-check-circle text-success fa-lg me-3"></i>
                      <span>Flexible Tenure</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="fas fa-check-circle text-success fa-lg me-3"></i>
                      <span>Minimal Documentation</span>
                    </div>
                  </div>
                </div>
                <Link to="/loan-application" className="btn btn-primary btn-lg me-3">
                  Apply Now <i className="fas fa-arrow-right ms-2"></i>
                </Link>
                <Link to="/bank-partners" className="btn btn-outline-primary btn-lg">
                  View Partners
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="appear-animation" data-appear-animation="fadeInRightShorter">
                <img 
                  src="/static/images/home-loan_info.svg" 
                  className="img-fluid" 
                  alt="Personal Loan"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Features */}
      <section className="section bg-light">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Personal Loan Features</h2>
              <p className="lead">Why choose our personal loan services?</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-rupee-sign fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Loan Amount</h5>
                  <p className="mb-0">Up to ₹50 Lakhs based on your income and credit profile</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-percentage fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Interest Rate</h5>
                  <p className="mb-0">Starting from 10.75% per annum with competitive rates</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-calendar-alt fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Tenure</h5>
                  <p className="mb-0">Flexible repayment tenure from 12 months to 60 months</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-clock fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Processing Time</h5>
                  <p className="mb-0">Quick approval and disbursal within 24-48 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="section bg-white">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h2 className="font-weight-bold mb-4">Eligibility Criteria</h2>
              <div className="row">
                <div className="col-12">
                  <div className="card border-0 shadow-sm mb-3">
                    <div className="card-body">
                      <h5 className="font-weight-bold mb-3">
                        <i className="fas fa-user-tie text-primary me-2"></i>
                        For Salaried Individuals
                      </h5>
                      <ul className="list-unstyled mb-0">
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Age: 21 to 60 years</li>
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Minimum Income: ₹25,000 per month</li>
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Work Experience: Minimum 2 years</li>
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Credit Score: 650 and above</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="card border-0 shadow-sm">
                    <div className="card-body">
                      <h5 className="font-weight-bold mb-3">
                        <i className="fas fa-briefcase text-primary me-2"></i>
                        For Self-Employed
                      </h5>
                      <ul className="list-unstyled mb-0">
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Age: 25 to 65 years</li>
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Business Vintage: Minimum 3 years</li>
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Annual Income: ₹3 Lakhs and above</li>
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Credit Score: 650 and above</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <h2 className="font-weight-bold mb-4">Required Documents</h2>
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-6">
                      <h6 className="font-weight-bold mb-3">Identity Proof</h6>
                      <ul className="list-unstyled mb-4">
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>PAN Card</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Aadhar Card</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Passport</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Driving License</li>
                      </ul>
                    </div>
                    <div className="col-md-6">
                      <h6 className="font-weight-bold mb-3">Income Proof</h6>
                      <ul className="list-unstyled mb-4">
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Salary Slips (3 months)</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Bank Statements (6 months)</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Form 16 / ITR</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Employment Certificate</li>
                      </ul>
                    </div>
                  </div>
                  <div className="alert alert-info mb-0">
                    <i className="fas fa-info-circle me-2"></i>
                    Additional documents may be required based on your profile and loan amount.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMI Calculator */}
      <LoanCalculator />

      {/* Use Cases */}
      <section className="section bg-light">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">What Can You Use Personal Loan For?</h2>
              <p className="lead">Flexible usage with no end-use restrictions</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-graduation-cap fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Education</h5>
                  <p className="mb-0">Fund your higher education, professional courses, or skill development programs</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-ring fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Wedding</h5>
                  <p className="mb-0">Make your special day memorable with funds for wedding expenses</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-plane fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Travel</h5>
                  <p className="mb-0">Plan your dream vacation or family trip without financial constraints</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-home fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Home Renovation</h5>
                  <p className="mb-0">Upgrade your home with renovation, interior design, or new appliances</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-heartbeat fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Medical Emergency</h5>
                  <p className="mb-0">Handle unexpected medical expenses for you or your family members</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-credit-card fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Debt Consolidation</h5>
                  <p className="mb-0">Consolidate multiple debts into a single, manageable EMI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="section bg-white">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Simple Application Process</h2>
              <p className="lead">Get your personal loan in just 4 easy steps</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <span className="text-white font-weight-bold h3 mb-0">1</span>
                </div>
                <h5 className="font-weight-bold mb-3">Apply Online</h5>
                <p className="mb-0">Fill out our simple online application form with your basic details</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <span className="text-white font-weight-bold h3 mb-0">2</span>
                </div>
                <h5 className="font-weight-bold mb-3">Document Upload</h5>
                <p className="mb-0">Upload required documents securely through our platform</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <span className="text-white font-weight-bold h3 mb-0">3</span>
                </div>
                <h5 className="font-weight-bold mb-3">Instant Approval</h5>
                <p className="mb-0">Get instant approval based on our quick verification process</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <span className="text-white font-weight-bold h3 mb-0">4</span>
                </div>
                <h5 className="font-weight-bold mb-3">Get Funds</h5>
                <p className="mb-0">Receive loan amount directly in your bank account within 24-48 hours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-primary text-white">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h3 className="font-weight-bold mb-2">Ready to Apply for Personal Loan?</h3>
              <p className="mb-0 opacity-75">
                Get instant approval with competitive rates and flexible repayment options. 
                Start your application today!
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <Link to="/loan-application" className="btn btn-light btn-lg">
                Apply Now <i className="fas fa-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PersonalLoan;
