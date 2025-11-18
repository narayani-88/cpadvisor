import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LoanCalculator from '../components/LoanCalculator';
import axios from 'axios';

const Home = () => {
  const [bankPartners, setBankPartners] = useState([]);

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
      setBankPartners(response.data.slice(0, 6)); // Show only first 6 partners
    } catch (error) {
      console.error('Error fetching bank partners:', error);
      // Fallback data when backend is not available
      setBankPartners([
        { id: 1, partner_name: 'ABFL Udyog Plus', logo: 'bank/adityabirlafinance.png' },
        { id: 2, partner_name: 'Aditya Birla Finance', logo: 'bank/adityabirlafinance.png' },
        { id: 3, partner_name: 'Axis Bank Credit Card', logo: 'bank/axis-bank.jpg' },
        { id: 4, partner_name: 'Bajaj Finance Instant', logo: 'bank/Bajaj_Finserv_Logo.png' },
        { id: 5, partner_name: 'Chola', logo: 'bank/Cholamandalam.png' },
        { id: 6, partner_name: 'Credit Saison', logo: 'bank/credit-saison.jpeg' }
      ]);
    }
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="headerBanner_new">
        <div className="container h-100 d-flex align-items-center">
          <div className="row align-items-center">
            <div className="col-lg-7 order-2 order-lg-1">
              <h1 className="text-primary fs-1 font-weight-semibold appear-animation" data-appear-animation="fadeInUpShorter">
                Building <span className="text-secondary">Financial Security</span> Together
              </h1>
              <p className="lead appear-animation" data-appear-animation="fadeInUpShorter" data-appear-animation-delay="100">
                Join forces with our experienced advisors to build a strong financial foundation for yourself and your loved ones. 
                Let's create a brighter future, together.
              </p>
            </div>
            <div className="col-lg-5 order-lg-2">
              <img 
                src="/static/images/home_banner.webp" 
                className="img-fluid appear-animation" 
                data-appear-animation="fadeInLeftShorter"
                alt="Financial Services"
                style={{ maxWidth: '100%', height: 'auto' }}
                onError={(e) => {
                  e.target.src = '/static/images/home-loan_info.svg';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Loans Section */}
      <section className="section section-height-3 m-0 border-0 mt2 bg-body">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h3 className="fw-bold">Loans</h3>
            </div>
            <div className="col-md-6 d-flex justify-content-start flex-column">
              <div className="card shadow mb-4 appear-animation" data-appear-animation="fadeInUpShorter">
                <div className="card-body">
                  <h4 className="card-title">Personal Loan</h4>
                  <p className="card-text">Unlock Your Dreams: Personal Loans Tailored to You.</p>
                  <Link to="/personel-loan" className="card-link">
                    Check Eligibility <i className="fa fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
              <div className="card shadow appear-animation" data-appear-animation="fadeInUpShorter" data-appear-animation-delay="300">
                <div className="card-body">
                  <h4 className="card-title">Business Loan</h4>
                  <p className="card-text">Fuel Your Business Growth: Explore Our Business Loan Options.</p>
                  <Link to="/business-loan" className="card-link">
                    Check Eligibility <i className="fa fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-5 offset-md-1 d-flex justify-content-start flex-column px-md-4">
              <img 
                src="/static/images/home-loan_info.svg" 
                className="img-fluid appear-animation" 
                data-appear-animation="fadeInLeftShorter"
                alt="Loan Information"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* EMI Calculator */}
      <LoanCalculator />

      {/* Why We Are Section */}
      <section className="section bg-white my-0">
        <div className="container py-5 my-5">
          <div className="row">
            <div className="col col-lg-12 text-center">
              <div className="divider divider-small divider-small-lg mt-0 text-center appear-animation" 
                   data-appear-animation="fadeInUpShorter" data-appear-animation-delay="0">
                <hr className="bg-primary border-radius m-auto" />
              </div>
              <div className="overflow-hidden mb-1">
                <h3 className="font-weight-semi-bold text-color-grey text-uppercase positive-ls-3 text-4 line-height-2 line-height-sm-7 mb-0 appear-animation" 
                    data-appear-animation="maskUp" data-appear-animation-delay="100">
                  Why We Are?
                </h3>
              </div>
              <h2 className="text-color-dark font-weight-bold text-8 pb-4 mb-0 appear-animation" 
                  data-appear-animation="fadeInUpShorter" data-appear-animation-delay="200">
                Empowering you with financial freedom
              </h2>
            </div>
          </div>
          <div className="row pt-5">
            <div className="col-md-4 my-3 appear-animation" data-appear-animation="fadeInUpShorter" data-appear-animation-delay="250">
              <div className="d-flex h-100 bg-white shadow-sm pt-3 border rounded px-3 flex-column anim-hover-translate-top-20px transition-3ms">
                <p className="text-center py-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="76" height="76" fill="currentColor" 
                       className="bi bi-unlock text-secondary" viewBox="0 0 16 16">
                    <path d="M11 1a2 2 0 0 0-2 2v4a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h5V3a3 3 0 0 1 6 0v4a.5.5 0 0 1-1 0V3a2 2 0 0 0-2-2M3 8a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1z"/>
                  </svg>
                </p>
                <h3 className="text-capitalize text-center">Unlock your financial potential</h3>
                <p className="text-center">
                  At CP Advisor, we partner with the top private banks, NBFCs, and insurance companies to offer you 
                  a wide range of products and services that cater to your diverse financial needs.
                </p>
              </div>
            </div>
            <div className="col-md-4 my-3 appear-animation" data-appear-animation="fadeInUpShorter" data-appear-animation-delay="300">
              <div className="d-flex h-100 bg-white shadow-sm pt-3 border rounded px-3 flex-column anim-hover-translate-top-20px transition-3ms">
                <p className="text-center py-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="76" height="76" fill="currentColor" 
                       className="bi bi-shield-check text-secondary" viewBox="0 0 16 16">
                    <path d="M7.068.727c.243-.97 1.62-.97 1.864 0l.071.286a.96.96 0 0 0 1.622.434l.205-.211c.695-.719 1.888-.03 1.613.931l-.08.284a.96.96 0 0 0 1.187 1.187l.283-.081c.96-.275 1.65.918.931 1.613l-.211.205a.96.96 0 0 0 .434 1.622l.286.071c.97.243.97 1.62 0 1.864l-.286.071a.96.96 0 0 0-.434 1.622l.211.205c.719.695.03 1.888-.931 1.613l-.284-.08a.96.96 0 0 0-1.187 1.187l.081.283c.275.96-.918 1.65-1.613.931l-.205-.211a.96.96 0 0 0-1.622.434l-.071.286c-.243.97-1.62.97-1.864 0l-.071-.286a.96.96 0 0 0-1.622-.434l-.205.211c-.695.719-1.888.03-1.613-.931l.08-.284a.96.96 0 0 0-1.186-1.187l-.284.081c-.96.275-1.65-.918-.931-1.613l.211-.205a.96.96 0 0 0-.434-1.622l-.286-.071c-.97-.243-.97-1.62 0-1.864l.286-.071a.96.96 0 0 0 .434-1.622l-.211-.205c-.719-.695-.03-1.888.931-1.613l.284.08a.96.96 0 0 0 1.187-1.186l-.081-.284c-.275-.96.918-1.65 1.613-.931l.205.211a.96.96 0 0 0 1.622-.434zM12.973 8.5H8.25l-2.834 3.779A4.998 4.998 0 0 0 12.973 8.5m0-1a4.998 4.998 0 0 0-7.557-3.779l2.834 3.78zM5.048 3.967l-.087.065zm-.431.355A4.98 4.98 0 0 0 3.002 8c0 1.455.622 2.765 1.615 3.678L7.375 8zm.344 7.646.087.065z"/>
                  </svg>
                </p>
                <h3 className="text-capitalize text-center">Expertise at your service</h3>
                <p className="text-center">
                  From loan consultancy to comprehensive financial services, our team of seasoned professionals 
                  is here to guide you towards making informed decisions that secure your financial future.
                </p>
              </div>
            </div>
            <div className="col-md-4 my-3 appear-animation" data-appear-animation="fadeInUpShorter" data-appear-animation-delay="500">
              <div className="d-flex h-100 bg-white shadow-sm pt-3 border rounded px-3 flex-column anim-hover-translate-top-20px transition-3ms">
                <p className="text-center py-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="76" height="76" fill="currentColor" 
                       className="bi bi-shield-check text-secondary" viewBox="0 0 16 16">
                    <path d="M5.338 1.59a61 61 0 0 0-2.837.856.48.48 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.7 10.7 0 0 0 2.287 2.233c.346.244.652.42.893.533q.18.085.293.118a1 1 0 0 0 .101.025 1 1 0 0 0 .1-.025q.114-.034.294-.118c.24-.113.547-.29.893-.533a10.7 10.7 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.8 11.8 0 0 1-2.517 2.453 7 7 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7 7 0 0 1-1.048-.625 11.8 11.8 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 63 63 0 0 1 5.072.56"/>
                    <path d="M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0"/>
                  </svg>
                </p>
                <h3 className="text-capitalize text-center">Your trusted financial ally</h3>
                <p className="text-center">
                  Looking for accounting and taxation services? Look no further! CP Advisor provides tailored 
                  solutions that ensure your finances are in order and compliant with regulations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bank Partners Section */}
      <section className="BankDetails" style={{ backgroundColor: '#faf5ea' }}>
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
                  Bank Partners
                </h3>
              </div>
              <h2 className="text-color-dark font-weight-bold text-8 pb-4 mb-0 appear-animation" 
                  data-appear-animation="fadeInUpShorter" data-appear-animation-delay="200">
                Trusted Loans
              </h2>
            </div>
          </div>
          <div className="row">
            {bankPartners.map((partner, index) => (
              <div key={partner.id} className="col-lg-4 col-md-6 mb-4 appear-animation" 
                   style={{ cursor: 'pointer' }} 
                   data-appear-animation="fadeInUpShorter" 
                   data-appear-animation-delay="200">
                <div className="card border h-100 rounded-0 card-shadow" style={{ borderRadius: '12px !important' }}>
                  <img 
                    height="130px" 
                    className="mb-0 mt-3 card-img-top" 
                    src={getBankImagePath(partner.partner_name)} 
                    alt={partner.partner_name}
                    style={{ objectFit: 'contain', margin: 'auto', width: '90%', display: 'block' }}
                    onError={(e) => {
                      e.target.src = '/static/images/favicon.png';
                      console.log('Bank image failed to load for:', partner.partner_name);
                    }}
                  />
                  <div className="card-body p-2 d-flex flex-column align-items-center">
                    <h4 className="my-3 text-center">{partner.partner_name}</h4>
                    <Link 
                      className="btn btn-secondary btn-lg applnow_bank text-center" 
                      to={`/loan-application/${partner.partner_name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      Apply Loan
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="d-flex justify-content-end">
            <Link to="/bank-partners" className="btn btn-primary btn-lg">
              View more Partners &gt;
            </Link>
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="section border-0 bg-dark m-0 p-relative">
        <div className="particles-wrapper z-index-1">
          <div id="particles-1"></div>
        </div>
        <div className="container py-5 p-relative z-index-2">
          <div className="row">
            <div className="col text-center">
              <div className="divider divider-small divider-small-lg mt-0 text-center appear-animation" 
                   data-appear-animation="fadeInUpShorter" data-appear-animation-delay="0">
                <hr className="bg-primary border-radius m-auto" />
              </div>
              <div className="overflow-hidden mb-1">
                <h3 className="font-weight-semi-bold text-color-grey text-uppercase positive-ls-3 text-4 line-height-2 line-height-sm-7 mb-0 appear-animation" 
                    data-appear-animation="maskUp" data-appear-animation-delay="100">
                  Company Stats
                </h3>
              </div>
              <h2 className="text-color-light font-weight-bold text-8 pb-4 mb-0 appear-animation" 
                  data-appear-animation="fadeInUpShorter" data-appear-animation-delay="200">
                Our Performance
              </h2>
            </div>
          </div>
          <div className="row pt-4 pb-3 counters text-light appear-animation" 
               data-appear-animation="fadeIn" data-appear-animation-delay="300">
            <div className="col-lg-3 mb-4 mb-lg-0">
              <div className="counter">
                <strong data-to="1700" data-append="+">1700+</strong>
                <label className="font-weight-semibold text-4 opacity-7">Trusted On Locations</label>
              </div>
            </div>
            <div className="col-lg-3 mb-4 mb-lg-0">
              <div className="counter">
                <strong data-to="6500" data-append="+">6500+</strong>
                <label className="font-weight-semibold text-4 opacity-7">DSA Partners</label>
              </div>
            </div>
            <div className="col-lg-3 mb-4 mb-sm-0">
              <div className="counter">
                <strong data-to="115000" data-append="+">115000+</strong>
                <label className="font-weight-semibold text-4 opacity-7">Satisfied Customers</label>
              </div>
            </div>
            <div className="col-lg-3 mb-4 mb-sm-0">
              <div className="counter">
                <strong data-to="1000" data-append=" Cr">1000 Cr</strong>
                <label className="font-weight-semibold text-4 opacity-7">Loan Disbursed</label>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="call-to-action call-to-action-in-footer mt-1 last_one" style={{ backgroundColor: '#faf5ea' }}>
        <div className="container">
          <div className="row pb-4 mt-4">
            <div className="text-center">
              <h3 className="mb-4">What our clients say</h3>
            </div>
            <div className="row">
              <div className="col-md-6 mb-4">
                <div className="card shadow-sm mb-2 bg-white rounded d-flex flex-column h-100">
                  <div className="card-body p-3 d-flex flex-column">
                    <blockquote className="ps-5 bsb-blockquote-icon flex-grow-1 lead mb-5">
                      I can't say enough about how smooth my loan approval process was with CPAdvisor! From start to finish, 
                      the team was incredibly supportive and guided me through every step. I was approved much quicker than I expected.
                    </blockquote>
                    <figure className="d-flex align-items-center m-0 px-0">
                      <div className="rounded rounded-circle border border-5" 
                           style={{ 
                             width: '80px', 
                             height: '80px',
                             backgroundSize: 'cover',
                             backgroundImage: "url('/static/images/testimonial1.png')",
                             backgroundRepeat: 'no-repeat'
                           }}>
                      </div>
                      <figcaption className="ms-3">
                        <h4 className="mb-1 h5">Jayesh Shah</h4>
                        <h5 className="fs-6 text-secondary mb-0">Manager</h5>
                        <div>
                          {[...Array(5)].map((_, i) => (
                            <i key={i} className="fa fa-star fa-star-filled pt-3"></i>
                          ))}
                        </div>
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-4">
                <div className="card shadow-sm mb-2 bg-white rounded d-flex flex-column h-100">
                  <div className="card-body p-3 d-flex flex-column">
                    <blockquote className="ps-5 bsb-blockquote-icon flex-grow-1 lead mb-5">
                      I was amazed at how fast and easy my loan approval process was with the help of CPAdvisor. 
                      They took the time to understand my needs and handled all the paperwork seamlessly.
                    </blockquote>
                    <figure className="d-flex align-items-center m-0 px-0">
                      <div className="rounded rounded-circle border border-5" 
                           style={{ 
                             width: '80px', 
                             height: '80px',
                             backgroundSize: 'cover',
                             backgroundImage: "url('/static/images/testimonial2.png')",
                             backgroundRepeat: 'no-repeat'
                           }}>
                      </div>
                      <figcaption className="ms-3">
                        <h4 className="mb-1 h5">Aditya Ghosh</h4>
                        <h5 className="fs-6 text-secondary mb-0">Client</h5>
                        <div>
                          {[...Array(5)].map((_, i) => (
                            <i key={i} className="fa fa-star fa-star-filled pt-3"></i>
                          ))}
                        </div>
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
