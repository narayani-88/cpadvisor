import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const BankPartners = () => {
  const [bankPartners, setBankPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  // Bank name to image filename mapping
  const getBankImagePath = (partnerName) => {
    const bankImageMap = {
      'ABFL Udyog Plus': '/static/images/bank/adityabirlafinance.png',
      'Aditya Birla Finance': '/static/images/bank/adityabirlafinance.png',
      'Aditya Birla (INSTANT LOAN)': '/static/images/bank/adityabirlafinance.png',
      'Axis Bank Credit Card': '/static/images/bank/axis-bank.jpg',
      'Axis Bank': '/static/images/bank/axis-bank.jpg',
      'Bajaj Finance Instant': '/static/images/bank/Bajaj_Finserv_Logo.png',
      'Bajaj Finance': '/static/images/bank/Bajaj_Finserv_Logo.png',
      'Chola': '/static/images/bank/Cholamandalam.png',
      'Cholamandalam': '/static/images/bank/Cholamandalam.png',
      'Credit Saison': '/static/images/bank/credit-saison.jpeg',
      'Credit Vidya': '/static/images/bank/credit-vidya.jpeg',
      'HDFC Bank': '/static/images/bank/hdfc-bank-logo.jpg',
      'IIFL Finance': '/static/images/bank/iifl-logo.gif',
      'Paysense': '/static/images/bank/paysense.png',
      'Faircent': '/static/images/bank/faircent.png',
      'Faircent Pro': '/static/images/bank/faircent-pro.png',
      'Finnable': '/static/images/bank/finnable-logo.png',
      'Flexi Loans': '/static/images/bank/flexi-loans.png',
      'FTCash': '/static/images/bank/ftcash.png',
      'Hero Fincorp': '/static/images/bank/hero-fincorp.jpeg',
      'IDFC First Bank': '/static/images/bank/idfc-first-bank-credit-card.jpg',
      'InCred': '/static/images/bank/incred.jpeg',
      'Indifi': '/static/images/bank/indifi.png',
      'LendingKart': '/static/images/bank/lendingkart.png',
      'L&T Finance': '/static/images/bank/lt-finance.jpeg',
      'Olyv': '/static/images/bank/olyv.jpeg',
      'Piramal Finance': '/static/images/bank/piramal-finance.jpeg',
      'Poonawalla Fincorp': '/static/images/bank/poonawallah-fincorp.png',
      'Prefr': '/static/images/bank/prefr.jpg'
    };
    
    return bankImageMap[partnerName] || '/static/images/favicon.png';
  };

  useEffect(() => {
    fetchBankPartners();
  }, []);

  const fetchBankPartners = async () => {
    try {
      const response = await axios.get('/api/bank-partners');
      setBankPartners(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bank partners:', error);
      // Fallback data when backend is not available
      setBankPartners([
        { id: 1, partner_name: 'ABFL Udyog Plus', logo: 'bank/adityabirlafinance.png', prs_loan_comission: '2', bus_loan_comission: '2' },
        { id: 2, partner_name: 'Aditya Birla Finance', logo: 'bank/adityabirlafinance.png', prs_loan_comission: '2' },
        { id: 3, partner_name: 'Axis Bank Credit Card', logo: 'bank/axis-bank.jpg' },
        { id: 4, partner_name: 'Bajaj Finance Instant', logo: 'bank/Bajaj_Finserv_Logo.png', prs_loan_comission: '1' },
        { id: 5, partner_name: 'Chola', logo: 'bank/Cholamandalam.png', prs_loan_comission: '2' },
        { id: 6, partner_name: 'Credit Saison', logo: 'bank/credit-saison.jpeg', bus_loan_comission: '2' },
        { id: 7, partner_name: 'HDFC Bank', logo: 'bank/hdfc-bank-logo.jpg', prs_loan_comission: '1.5' },
        { id: 8, partner_name: 'IIFL Finance', logo: 'bank/iifl-logo.gif', prs_loan_comission: '2' }
      ]);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <section className="page-header page-header-classic page-header-sm">
        <div className="container">
          <div className="row">
            <div className="col-md-8 order-2 order-md-1 align-self-center p-static">
              <h1 data-title-border>Our Bank Partners</h1>
            </div>
            <div className="col-md-4 order-1 order-md-2 align-self-center">
              <ul className="breadcrumb d-block text-md-end">
                <li><Link to="/" className="text-white">Home</Link></li>
                <li className="active">Bank Partners</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="section bg-light">
        <div className="container py-5">
          <div className="row pb-5">
            <div className="col col-lg-12 text-center">
              <div className="divider divider-small divider-small-lg mt-0 text-center appear-animation" 
                   data-appear-animation="fadeInUpShorter" data-appear-animation-delay="0">
                <hr className="bg-primary border-radius m-auto" />
              </div>
              <div className="overflow-hidden mb-1">
                <h3 className="font-weight-semi-bold text-color-grey text-uppercase positive-ls-3 text-4 line-height-2 line-height-sm-7 mb-0 appear-animation" 
                    data-appear-animation="maskUp" data-appear-animation-delay="100">
                  Trusted Partners
                </h3>
              </div>
              <h2 className="text-color-dark font-weight-bold text-8 pb-4 mb-0 appear-animation" 
                  data-appear-animation="fadeInUpShorter" data-appear-animation-delay="200">
                Leading Financial Institutions
              </h2>
              <p className="lead mb-5">
                We have partnered with India's most trusted banks and financial institutions to bring you 
                the best loan products with competitive interest rates and flexible terms.
              </p>
            </div>
          </div>

          <div className="row">
            {bankPartners.map((partner, index) => (
              <div key={partner.id} className="col-lg-4 col-md-6 mb-4 appear-animation" 
                   data-appear-animation="fadeInUpShorter" 
                   data-appear-animation-delay={200 + (index * 100)}>
                <div className="card border h-100 rounded-0 card-shadow" 
                     style={{ borderRadius: '12px !important', cursor: 'pointer' }}>
                  <img 
                    height="150px" 
                    className="mb-0 mt-3 card-img-top" 
                    src={getBankImagePath(partner.partner_name)} 
                    alt={partner.partner_name}
                    style={{ objectFit: 'contain', margin: 'auto', width: '90%', display: 'block' }}
                    onError={(e) => {
                      e.target.src = '/static/images/favicon.png';
                      console.log('Bank image failed to load for:', partner.partner_name);
                    }}
                  />
                  <div className="card-body p-3 d-flex flex-column">
                    <h4 className="my-3 text-center flex-grow-1">{partner.partner_name}</h4>
                    
                    {/* Commission Info */}
                    <div className="mb-3">
                      {partner.prs_loan_comission && (
                        <div className="d-flex justify-content-between mb-2">
                          <span className="text-muted">Personal Loan:</span>
                          <span className="badge bg-success">{partner.prs_loan_comission}% Commission</span>
                        </div>
                      )}
                      {partner.bus_loan_comission && (
                        <div className="d-flex justify-content-between mb-2">
                          <span className="text-muted">Business Loan:</span>
                          <span className="badge bg-primary">{partner.bus_loan_comission}% Commission</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="d-flex gap-2">
                      <Link 
                        className="btn btn-secondary btn-sm flex-fill" 
                        to={`/loan-application/${partner.partner_name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        Apply Loan
                      </Link>
                      {partner.link && (
                        <a 
                          href={partner.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn btn-outline-primary btn-sm"
                        >
                          <i className="fas fa-external-link-alt"></i>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {bankPartners.length === 0 && (
            <div className="text-center py-5">
              <h4>No bank partners found.</h4>
              <p className="text-muted">Please check back later for updated partner information.</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Our Partners Section */}
      <section className="section bg-white">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Why Choose Our Partner Banks?</h2>
              <p className="lead">We work with only the most trusted and reliable financial institutions</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <i className="fas fa-shield-alt fa-3x text-primary mb-3"></i>
                  <h4>Trusted & Secure</h4>
                  <p>All our partner banks are RBI approved and follow strict security protocols to protect your data.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <i className="fas fa-percentage fa-3x text-primary mb-3"></i>
                  <h4>Competitive Rates</h4>
                  <p>Get the best interest rates and flexible repayment terms tailored to your financial needs.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <i className="fas fa-clock fa-3x text-primary mb-3"></i>
                  <h4>Quick Processing</h4>
                  <p>Fast loan approval and disbursal process with minimal documentation requirements.</p>
                </div>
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
              <h3 className="font-weight-bold mb-2">Ready to Apply for a Loan?</h3>
              <p className="mb-0">
                Choose from our trusted partner banks and get the best loan deals with competitive interest rates.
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

export default BankPartners;
