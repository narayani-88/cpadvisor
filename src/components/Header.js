import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const location = useLocation();

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  return (
    <>
      <style>
        {`
          #header .header-nav-main.header-nav-main-text-size-4 nav>ul>li>a {
            font-size: 1.1rem;
          }
          
          .dropdown:hover .dropdown-menu {
            display: block;
          }
          
          .dropdown-menu {
            margin-top: 0;
          }
          
          .nav-pills .nav-link.dropdown-toggle {
            color: inherit;
            background: none;
            border: none;
            padding: 0.5rem 1rem;
          }
          
          .nav-pills .nav-link.dropdown-toggle:hover {
            color: var(--bs-nav-pills-link-active-color);
            background-color: var(--bs-nav-pills-link-active-bg);
          }
        `}
      </style>
      <header 
        id="header" 
        className="" 
        data-plugin-options="{'stickyEnabled': true, 'stickyEnableOnBoxed': true, 'stickyEnableOnMobile': false, 'stickyChangeLogo': false, 'stickyStartAt': 53, 'stickySetTop': '0'}"
      >
        <div className="header-body border-top-0 h-auto box-shadow-none">
          <div className="header-container header-container-height-sm container p-static">
            <div className="header-row">
              <div className="header-column">
                <div className="header-row">
                  <div className="header-logo">
                    <Link to="/" aria-label="Home">
                      <img alt="CP Advisor" height="55" src="/static/images/horizontal_logo.png" />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="header-column justify-content-end">
                <div className="header-row">
                  <div className={`header-nav header-nav-links ${isNavOpen ? '' : 'collapse'}`}>
                    <div className="header-nav-main header-nav-main-square header-nav-main-dropdown-no-borders header-nav-main-dropdown-border-radius header-nav-main-text-capitalize header-nav-main-text-size-4 header-nav-main-arrows header-nav-main-full-width-mega-menu header-nav-main-mega-menu-bg-hover header-nav-main-effect-2">
                      <nav className={isNavOpen ? '' : 'collapse'}>
                        <ul className="nav nav-pills" id="mainNav">
                          <li className="nav-item">
                            <Link 
                              to="/about" 
                              className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
                            >
                              About
                            </Link>
                          </li>
                          <li className="nav-item dropdown">
                            <a 
                              className="nav-link dropdown-toggle" 
                              href="#"
                              role="button"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                              onClick={(e) => e.preventDefault()}
                            >
                              Loans
                            </a>
                            <ul className="dropdown-menu">
                              <li>
                                <Link 
                                  className="dropdown-item" 
                                  to="/personel-loan"
                                >
                                  Personal Loan
                                </Link>
                              </li>
                              <li>
                                <Link 
                                  className="dropdown-item" 
                                  to="/business-loan"
                                >
                                  Business Loan
                                </Link>
                              </li>
                            </ul>
                          </li>
                          <li className="nav-item d-block d-md-none">
                            <Link 
                              to="/loan-application" 
                              className="nav-link"
                            >
                              Apply For Loan
                            </Link>
                          </li>
                          <li className="nav-item">
                            <Link 
                              to="/bank-partners" 
                              className={`nav-link ${location.pathname === '/bank-partners' ? 'active' : ''}`}
                            >
                              Partners
                            </Link>
                          </li>
                          <li className="nav-item">
                            <Link 
                              to="/agent-request" 
                              className={`nav-link ${location.pathname === '/agent-request' ? 'active' : ''}`}
                            >
                              Become a Partner
                            </Link>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                  <Link 
                    to="/loan-application" 
                    className="btn btn-modern btn-secondary btn-arrow-effect-1 text-capitalize text-2-5 d-none d-md-block btn-sm transition-2ms rounded-3"
                  >
                    Apply For Loan
                  </Link>
                  <Link 
                    to="/login" 
                    className="btn btn-modern btn-primary btn-arrow-effect-1 text-capitalize text-2-5 ms-1 me-1 btn-sm transition-2ms rounded-3"
                  >
                    Login
                  </Link>
                  <button 
                    className="btn header-btn-collapse-nav" 
                    onClick={toggleNav}
                  >
                    <i className="fas fa-bars"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
