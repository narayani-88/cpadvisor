import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="page-header page-header-classic page-header-sm">
        <div className="container">
          <div className="row">
            <div className="col-md-8 order-2 order-md-1 align-self-center p-static">
              <h1 data-title-border>About Us</h1>
            </div>
            <div className="col-md-4 order-1 order-md-2 align-self-center">
              <ul className="breadcrumb d-block text-md-end">
                <li><Link to="/" className="text-white">Home</Link></li>
                <li className="active">About Us</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section bg-white">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="appear-animation" data-appear-animation="fadeInLeftShorter">
                <h2 className="font-weight-bold text-8 mb-4">Building Financial Security Together</h2>
                <p className="lead mb-4">
                  At CP Advisor, we are committed to empowering individuals and businesses with comprehensive 
                  financial solutions that pave the way for a secure and prosperous future.
                </p>
                <p className="mb-4">
                  With years of experience in the financial services industry, we have established ourselves 
                  as a trusted partner for thousands of customers across India. Our mission is to provide 
                  accessible, transparent, and customer-centric financial services that help our clients 
                  achieve their dreams and aspirations.
                </p>
                <p className="mb-4">
                  We specialize in providing long-term housing loans to customers belonging to the Low Income 
                  Group (LIG) and Middle Income Groups (MIG) in peripherals of urban India and semi-urban India. 
                  Our partnerships with leading banks and NBFCs ensure that we can offer competitive rates 
                  and flexible terms to suit diverse financial needs.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="appear-animation" data-appear-animation="fadeInRightShorter">
                <img 
                  src="/static/images/about/img1.jpg" 
                  className="img-fluid rounded shadow-lg" 
                  alt="About CP Advisor"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="section bg-light">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Our Mission & Vision</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-5">
                  <i className="fas fa-bullseye fa-3x text-primary mb-4"></i>
                  <h4 className="font-weight-bold mb-3">Our Mission</h4>
                  <p className="mb-0">
                    To democratize access to financial services by providing innovative, transparent, 
                    and customer-focused solutions that empower individuals and businesses to achieve 
                    their financial goals and build a secure future.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-5">
                  <i className="fas fa-eye fa-3x text-primary mb-4"></i>
                  <h4 className="font-weight-bold mb-3">Our Vision</h4>
                  <p className="mb-0">
                    To become India's most trusted and preferred financial services partner, 
                    known for our integrity, innovation, and commitment to customer success, 
                    while contributing to the nation's economic growth and financial inclusion.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section bg-white">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Our Core Values</h2>
              <p className="lead">The principles that guide everything we do</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <i className="fas fa-handshake fa-2x text-white"></i>
                </div>
                <h4 className="font-weight-bold mb-3">Trust & Integrity</h4>
                <p>
                  We build lasting relationships based on trust, transparency, and ethical practices. 
                  Our clients' interests always come first.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <i className="fas fa-users fa-2x text-white"></i>
                </div>
                <h4 className="font-weight-bold mb-3">Customer Focus</h4>
                <p>
                  Every decision we make is centered around our customers' needs and satisfaction. 
                  We strive to exceed expectations at every touchpoint.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <i className="fas fa-lightbulb fa-2x text-white"></i>
                </div>
                <h4 className="font-weight-bold mb-3">Innovation</h4>
                <p>
                  We continuously innovate and adapt to changing market needs, leveraging technology 
                  to provide better and more efficient services.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <i className="fas fa-award fa-2x text-white"></i>
                </div>
                <h4 className="font-weight-bold mb-3">Excellence</h4>
                <p>
                  We are committed to delivering excellence in every aspect of our service, 
                  from product quality to customer experience.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <i className="fas fa-balance-scale fa-2x text-white"></i>
                </div>
                <h4 className="font-weight-bold mb-3">Responsibility</h4>
                <p>
                  We take responsibility for our actions and their impact on our customers, 
                  employees, and the communities we serve.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="text-center">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '80px', height: '80px' }}>
                  <i className="fas fa-rocket fa-2x text-white"></i>
                </div>
                <h4 className="font-weight-bold mb-3">Growth</h4>
                <p>
                  We believe in mutual growth - helping our customers grow while continuously 
                  improving and expanding our own capabilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-primary text-white">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold text-white">Why Choose CP Advisor?</h2>
              <p className="lead opacity-75">What sets us apart in the financial services industry</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="text-center">
                <div className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '60px', height: '60px' }}>
                  <i className="fas fa-clock fa-lg text-primary"></i>
                </div>
                <h5 className="font-weight-bold mb-2">Quick Processing</h5>
                <p className="opacity-75 mb-0">Fast loan approval and disbursal with minimal documentation</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="text-center">
                <div className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '60px', height: '60px' }}>
                  <i className="fas fa-percentage fa-lg text-primary"></i>
                </div>
                <h5 className="font-weight-bold mb-2">Best Rates</h5>
                <p className="opacity-75 mb-0">Competitive interest rates and flexible repayment options</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="text-center">
                <div className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '60px', height: '60px' }}>
                  <i className="fas fa-headset fa-lg text-primary"></i>
                </div>
                <h5 className="font-weight-bold mb-2">24/7 Support</h5>
                <p className="opacity-75 mb-0">Round-the-clock customer support and assistance</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="text-center">
                <div className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '60px', height: '60px' }}>
                  <i className="fas fa-shield-alt fa-lg text-primary"></i>
                </div>
                <h5 className="font-weight-bold mb-2">Secure & Safe</h5>
                <p className="opacity-75 mb-0">Bank-level security and complete data protection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-light">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Our Leadership Team</h2>
              <p className="lead">Meet the experienced professionals leading CP Advisor</p>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fas fa-user fa-2x text-white"></i>
                  </div>
                  <h5 className="font-weight-bold mb-1">Leadership Team</h5>
                  <p className="text-muted mb-3">Experienced Professionals</p>
                  <p className="mb-0">
                    Our leadership team brings decades of combined experience in financial services, 
                    ensuring expert guidance and strategic direction for our company and clients.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-secondary">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h3 className="font-weight-bold text-white mb-2">Ready to Start Your Financial Journey?</h3>
              <p className="text-white opacity-75 mb-0">
                Join thousands of satisfied customers who trust CP Advisor for their financial needs.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <Link to="/loan-application" className="btn btn-light btn-lg me-3">
                Apply for Loan
              </Link>
              <Link to="/agent-request" className="btn btn-outline-light btn-lg">
                Become Partner
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
