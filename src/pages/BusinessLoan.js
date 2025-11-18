import React from 'react';
import { Link } from 'react-router-dom';
import LoanCalculator from '../components/LoanCalculator';

const BusinessLoan = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="page-header page-header-classic page-header-sm">
        <div className="container">
          <div className="row">
            <div className="col-md-8 order-2 order-md-1 align-self-center p-static">
              <h1 data-title-border>Business Loan</h1>
            </div>
            <div className="col-md-4 order-1 order-md-2 align-self-center">
              <ul className="breadcrumb d-block text-md-end">
                <li><Link to="/" className="text-white">Home</Link></li>
                <li className="active">Business Loan</li>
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
                  Fuel Your Business Growth: <span className="text-primary">Explore Our Business Loan Options</span>
                </h2>
                <p className="lead mb-4">
                  Get business loans with competitive interest rates starting from 11.65% per annum. 
                  Quick approval, flexible terms, and dedicated support for your business needs.
                </p>
                <div className="row mb-4">
                  <div className="col-6">
                    <div className="d-flex align-items-center mb-3">
                      <i className="fas fa-check-circle text-success fa-lg me-3"></i>
                      <span>Quick Approval</span>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="fas fa-check-circle text-success fa-lg me-3"></i>
                      <span>Flexible Repayment</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center mb-3">
                      <i className="fas fa-check-circle text-success fa-lg me-3"></i>
                      <span>High Loan Amount</span>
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
                  alt="Business Loan"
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
              <h2 className="font-weight-bold">Business Loan Features</h2>
              <p className="lead">Designed to accelerate your business growth</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-rupee-sign fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Loan Amount</h5>
                  <p className="mb-0">Up to ₹5 Crores based on your business turnover and requirements</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-percentage fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Interest Rate</h5>
                  <p className="mb-0">Starting from 11.65% per annum with competitive business rates</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-calendar-alt fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Tenure</h5>
                  <p className="mb-0">Flexible repayment tenure from 12 months to 84 months</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-clock fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Processing Time</h5>
                  <p className="mb-0">Quick approval and disbursal within 3-7 working days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Business Loans */}
      <section className="section bg-white">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Types of Business Loans</h2>
              <p className="lead">Choose the right loan type for your business needs</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <i className="fas fa-building fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Term Loans</h5>
                  <p className="mb-3">Fixed amount loans for long-term business investments like equipment, expansion, or working capital.</p>
                  <ul className="list-unstyled">
                    <li><i className="fas fa-check text-success me-2"></i>Fixed interest rates</li>
                    <li><i className="fas fa-check text-success me-2"></i>Predictable EMIs</li>
                    <li><i className="fas fa-check text-success me-2"></i>Long tenure options</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <i className="fas fa-sync-alt fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Working Capital Loans</h5>
                  <p className="mb-3">Short-term financing to manage day-to-day operations, inventory, and cash flow requirements.</p>
                  <ul className="list-unstyled">
                    <li><i className="fas fa-check text-success me-2"></i>Flexible withdrawal</li>
                    <li><i className="fas fa-check text-success me-2"></i>Interest on utilized amount</li>
                    <li><i className="fas fa-check text-success me-2"></i>Quick access to funds</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <i className="fas fa-tools fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Equipment Financing</h5>
                  <p className="mb-3">Specialized loans for purchasing machinery, equipment, or technology for your business operations.</p>
                  <ul className="list-unstyled">
                    <li><i className="fas fa-check text-success me-2"></i>Equipment as collateral</li>
                    <li><i className="fas fa-check text-success me-2"></i>Lower interest rates</li>
                    <li><i className="fas fa-check text-success me-2"></i>Tax benefits available</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <i className="fas fa-home fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Loan Against Property</h5>
                  <p className="mb-3">Secured loans against commercial or residential property for business expansion or working capital.</p>
                  <ul className="list-unstyled">
                    <li><i className="fas fa-check text-success me-2"></i>Higher loan amounts</li>
                    <li><i className="fas fa-check text-success me-2"></i>Lower interest rates</li>
                    <li><i className="fas fa-check text-success me-2"></i>Longer tenure options</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <i className="fas fa-rocket fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Startup Loans</h5>
                  <p className="mb-3">Specially designed loans for new businesses and startups with flexible eligibility criteria.</p>
                  <ul className="list-unstyled">
                    <li><i className="fas fa-check text-success me-2"></i>Minimal documentation</li>
                    <li><i className="fas fa-check text-success me-2"></i>Flexible eligibility</li>
                    <li><i className="fas fa-check text-success me-2"></i>Mentorship support</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <i className="fas fa-credit-card fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Business Credit Cards</h5>
                  <p className="mb-3">Revolving credit facility for managing business expenses with rewards and cashback benefits.</p>
                  <ul className="list-unstyled">
                    <li><i className="fas fa-check text-success me-2"></i>Revolving credit limit</li>
                    <li><i className="fas fa-check text-success me-2"></i>Rewards and cashback</li>
                    <li><i className="fas fa-check text-success me-2"></i>Expense tracking</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="section bg-light">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h2 className="font-weight-bold mb-4">Eligibility Criteria</h2>
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h5 className="font-weight-bold mb-3">
                    <i className="fas fa-briefcase text-primary me-2"></i>
                    General Requirements
                  </h5>
                  <ul className="list-unstyled mb-0">
                    <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Business Age: Minimum 2-3 years in operation</li>
                    <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Annual Turnover: Minimum ₹10 Lakhs per annum</li>
                    <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Credit Score: 650 and above (business and personal)</li>
                    <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Profit Margin: Positive cash flow for last 2 years</li>
                    <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Legal Entity: Proprietorship, Partnership, Pvt Ltd, LLP</li>
                    <li className="mb-2"><i className="fas fa-check text-success me-2"></i>Age: Applicant should be 21-65 years</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <h2 className="font-weight-bold mb-4">Required Documents</h2>
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <div className="row">
                    <div className="col-12 mb-4">
                      <h6 className="font-weight-bold mb-3">Business Documents</h6>
                      <ul className="list-unstyled">
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Business Registration Certificate</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>GST Registration Certificate</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Partnership Deed / MOA & AOA</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Trade License</li>
                      </ul>
                    </div>
                    <div className="col-12 mb-4">
                      <h6 className="font-weight-bold mb-3">Financial Documents</h6>
                      <ul className="list-unstyled">
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>ITR for last 2-3 years</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Audited Financial Statements</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Bank Statements (12 months)</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>GST Returns</li>
                      </ul>
                    </div>
                    <div className="col-12">
                      <h6 className="font-weight-bold mb-3">Personal Documents</h6>
                      <ul className="list-unstyled">
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>PAN Card & Aadhar Card</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Address Proof</li>
                        <li className="mb-1"><i className="fas fa-file-alt text-primary me-2"></i>Passport Size Photographs</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMI Calculator */}
      <LoanCalculator />

      {/* Benefits */}
      <section className="section bg-white">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Why Choose Our Business Loans?</h2>
              <p className="lead">Comprehensive benefits designed for business success</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="d-flex align-items-start">
                <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                     style={{ width: '50px', height: '50px', minWidth: '50px' }}>
                  <i className="fas fa-tachometer-alt text-white"></i>
                </div>
                <div>
                  <h5 className="font-weight-bold mb-2">Quick Processing</h5>
                  <p className="mb-0">Fast approval and disbursal process with minimal paperwork and digital verification.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="d-flex align-items-start">
                <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                     style={{ width: '50px', height: '50px', minWidth: '50px' }}>
                  <i className="fas fa-percentage text-white"></i>
                </div>
                <div>
                  <h5 className="font-weight-bold mb-2">Competitive Rates</h5>
                  <p className="mb-0">Industry-leading interest rates with transparent pricing and no hidden charges.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="d-flex align-items-start">
                <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                     style={{ width: '50px', height: '50px', minWidth: '50px' }}>
                  <i className="fas fa-cog text-white"></i>
                </div>
                <div>
                  <h5 className="font-weight-bold mb-2">Flexible Terms</h5>
                  <p className="mb-0">Customizable loan terms and repayment schedules to match your business cash flow.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="d-flex align-items-start">
                <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                     style={{ width: '50px', height: '50px', minWidth: '50px' }}>
                  <i className="fas fa-headset text-white"></i>
                </div>
                <div>
                  <h5 className="font-weight-bold mb-2">Dedicated Support</h5>
                  <p className="mb-0">Dedicated relationship manager for personalized service and ongoing support.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="d-flex align-items-start">
                <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                     style={{ width: '50px', height: '50px', minWidth: '50px' }}>
                  <i className="fas fa-shield-alt text-white"></i>
                </div>
                <div>
                  <h5 className="font-weight-bold mb-2">Secure Process</h5>
                  <p className="mb-0">Bank-level security and data protection with complete confidentiality assured.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="d-flex align-items-start">
                <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                     style={{ width: '50px', height: '50px', minWidth: '50px' }}>
                  <i className="fas fa-chart-line text-white"></i>
                </div>
                <div>
                  <h5 className="font-weight-bold mb-2">Growth Partnership</h5>
                  <p className="mb-0">Long-term partnership approach with additional financial solutions as you grow.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="section bg-light">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Business Loan Application Process</h2>
              <p className="lead">Get your business loan in 5 simple steps</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-2-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <span className="text-white font-weight-bold h3 mb-0">1</span>
                </div>
                <h6 className="font-weight-bold mb-3">Apply Online</h6>
                <p className="mb-0 small">Submit your business loan application with basic business details</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-2-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <span className="text-white font-weight-bold h3 mb-0">2</span>
                </div>
                <h6 className="font-weight-bold mb-3">Document Submission</h6>
                <p className="mb-0 small">Upload business and financial documents securely through our platform</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-2-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <span className="text-white font-weight-bold h3 mb-0">3</span>
                </div>
                <h6 className="font-weight-bold mb-3">Verification</h6>
                <p className="mb-0 small">Our team verifies your documents and business credentials</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-2-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <span className="text-white font-weight-bold h3 mb-0">4</span>
                </div>
                <h6 className="font-weight-bold mb-3">Approval</h6>
                <p className="mb-0 small">Get loan approval with terms and conditions based on your profile</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-2-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <span className="text-white font-weight-bold h3 mb-0">5</span>
                </div>
                <h6 className="font-weight-bold mb-3">Disbursal</h6>
                <p className="mb-0 small">Receive funds directly in your business account within 3-7 days</p>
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
              <h3 className="font-weight-bold mb-2">Ready to Grow Your Business?</h3>
              <p className="mb-0 opacity-75">
                Get the funding you need to take your business to the next level. 
                Apply for a business loan today and unlock your growth potential!
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <Link to="/loan-application" className="btn btn-light btn-lg">
                Apply for Business Loan <i className="fas fa-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessLoan;
