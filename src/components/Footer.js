import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
      <style>
        {`
          #footer .footer li {
            font-size: 14px;
          }
        `}
      </style>
      <footer id="footer" style={{ background: '#010e19' }}>
        <div className="container">
          <div className="row py-5 my-4 footer">
            <div className="col-md-6 col-lg-3 mb-4 mb-lg-0 order-lg-1">
              <h3 className="text-3 mb-3">
                <Link to="/" className="text-decoration-none">
                  <img 
                    src="/static/images/horizontal_logo.png" 
                    alt="" 
                    height="56" 
                    className="img-fluid custom-img-fluid-center" 
                    style={{ height: '56px' }}
                  />
                </Link>
              </h3>
              <p className="pe-1 text-light opacity-8">
                The Company provides long-term housing loans to customers belonging to the Low Income Group (LIG) 
                and Middle Income Groups (MIG) in peripherals of urban India and semi-urban India.
              </p>
            </div>
            <div className="col-md-6 col-lg-3 mb-4 mb-md-0 order-lg-2 order-md-3">
              <h4 className="mb-3 font-weight-medium">Company</h4>
              <ul className="list-unstyled">
                <li className="mb-1">
                  <Link to="/about" className="text-light opacity-8">About Us</Link>
                </li>
                <li className="mb-1">
                  <Link to="/blogs" className="text-light opacity-8">Blogs</Link>
                </li>
                <li className="mb-1">
                  <Link to="/bank-partners" className="text-light opacity-8">Products</Link>
                </li>
                <li className="mb-1">
                  <Link to="/privacy-policy" className="text-light opacity-8">Privacy Policy</Link>
                </li>
                <li className="mb-1">
                  <Link to="/terms-and-conditions" className="text-light opacity-8">Terms & Conditions</Link>
                </li>
                <li className="mb-1">
                  <Link to="/testimonials" className="text-light opacity-8">Testimonials</Link>
                </li>
                <li className="mb-1">
                  <Link to="/faq" className="text-light opacity-8">FAQ</Link>
                </li>
              </ul>
            </div>
            <div className="col-md-6 col-lg-3 mb-4 mb-lg-0 order-lg-3 order-md-4">
              <h4 className="mb-3 font-weight-medium">Useful Links</h4>
              <ul className="list-unstyled">
                <li className="mb-1">
                  <Link to="/loan-application" className="text-light opacity-8">Apply for Loan</Link>
                </li>
                <li className="mb-1">
                  <Link to="/agent-request" className="text-light opacity-8">Become Agent</Link>
                </li>
                <li className="mb-1">
                  <a href="https://sachet.rbi.org.in" target="_blank" rel="noopener noreferrer" className="text-light opacity-8">
                    RBI Sachet
                  </a>
                </li>
                <li className="mb-1">
                  <Link to="/authorize-dsa" className="text-light opacity-8">Our Authorized DSA</Link>
                </li>
              </ul>
            </div>
            <div className="col-md-6 col-lg-3 order-lg-4 order-md-2 mb-md-5">
              <h4 className="mb-3 font-weight-medium">Address & Contact</h4>
              <ul className="list list-icons list-icons-lg">
                <li className="mb-1">
                  <i className="far fa-dot-circle text-color-white"></i>
                  <p className="m-0 text-light opacity-8">
                    Shop no 13 First floor, Gangotri Nagar, Surat, Gujarat-394221
                  </p>
                </li>
                <li className="mb-1">
                  <i className="fab fa-whatsapp text-color-white"></i>
                  <p className="m-0">
                    <a href="tel:+919016182256" className="text-light opacity-8">
                      (+91) 9016182256
                    </a>
                  </p>
                </li>
                <li className="mb-1">
                  <i className="far fa-envelope text-color-white"></i>
                  <p className="m-0">
                    <a href="mailto:support@cpadvisordigital.in" className="text-light opacity-8">
                      support@cpadvisordigital.in
                    </a>
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-copyright">
          <div className="container py-2">
            <div className="row text-center">
              <div className="col">
                <p className="alternative-font-4 text-3 text-color-light opacity-8">
                  Copyright© Financial Services. All rights reserved
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
