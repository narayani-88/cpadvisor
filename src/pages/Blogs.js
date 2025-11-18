import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Blogs = () => {
  const [blogs] = useState([
    {
      id: 1,
      title: "Understanding Personal Loan Interest Rates in 2024",
      excerpt: "Learn about the factors that affect personal loan interest rates and how to get the best deals in the current market.",
      image: "/static/images/blog/1.png",
      date: "March 15, 2024",
      category: "Personal Finance",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Business Loan vs Personal Loan: Which is Right for You?",
      excerpt: "Compare business loans and personal loans to determine which financing option best suits your entrepreneurial needs.",
      image: "/static/images/blog/2.jpg",
      date: "March 10, 2024",
      category: "Business Finance",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Top 10 Tips to Improve Your Credit Score",
      excerpt: "Discover proven strategies to boost your credit score and increase your chances of loan approval with better terms.",
      image: "/static/images/blog/3.png",
      date: "March 5, 2024",
      category: "Credit Management",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "How to Calculate EMI: A Complete Guide",
      excerpt: "Master the art of EMI calculation with our comprehensive guide including formulas, examples, and practical tips.",
      image: "/static/images/blog/4.jpeg",
      date: "February 28, 2024",
      category: "Financial Planning",
      readTime: "8 min read"
    },
    {
      id: 5,
      title: "Digital Lending Revolution in India",
      excerpt: "Explore how digital lending platforms are transforming the financial landscape and making loans more accessible.",
      image: "/static/images/blog/5.jpg",
      date: "February 20, 2024",
      category: "Industry Trends",
      readTime: "10 min read"
    },
    {
      id: 6,
      title: "Small Business Funding Options in 2024",
      excerpt: "Comprehensive overview of various funding options available for small businesses including loans, grants, and investments.",
      image: "/static/images/blog/6.png",
      date: "February 15, 2024",
      category: "Business Finance",
      readTime: "9 min read"
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Personal Finance', 'Business Finance', 'Credit Management', 'Financial Planning', 'Industry Trends'];

  const filteredBlogs = selectedCategory === 'All' 
    ? blogs 
    : blogs.filter(blog => blog.category === selectedCategory);

  return (
    <div>
      {/* Page Header */}
      <section className="page-header page-header-classic page-header-sm">
        <div className="container">
          <div className="row">
            <div className="col-md-8 order-2 order-md-1 align-self-center p-static">
              <h1 data-title-border>Financial Insights & Tips</h1>
            </div>
            <div className="col-md-4 order-1 order-md-2 align-self-center">
              <ul className="breadcrumb d-block text-md-end">
                <li><Link to="/" className="text-white">Home</Link></li>
                <li className="active">Blogs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Header */}
      <section className="section bg-white">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h2 className="font-weight-bold text-8 mb-4">Stay Informed with Our Latest Insights</h2>
              <p className="lead mb-5">
                Discover expert advice, industry trends, and practical tips to make informed financial decisions. 
                Our blog covers everything from personal finance to business loans and credit management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="section bg-light">
        <div className="container py-4">
          <div className="row">
            <div className="col-lg-12">
              <div className="d-flex flex-wrap justify-content-center gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-outline-primary'} btn-sm`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section bg-white">
        <div className="container py-5">
          <div className="row">
            {filteredBlogs.map((blog, index) => (
              <div key={blog.id} className="col-lg-4 col-md-6 mb-5">
                <article className="card border-0 shadow-sm h-100 appear-animation" 
                         data-appear-animation="fadeInUpShorter" 
                         data-appear-animation-delay={200 + (index * 100)}>
                  <div className="card-img-top position-relative overflow-hidden">
                    <img 
                      src={blog.image} 
                      className="img-fluid w-100" 
                      alt={blog.title}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="position-absolute top-0 start-0 m-3">
                      <span className="badge bg-primary">{blog.category}</span>
                    </div>
                  </div>
                  <div className="card-body p-4 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <small className="text-muted">
                        <i className="fas fa-calendar-alt me-1"></i>
                        {blog.date}
                      </small>
                      <small className="text-muted">
                        <i className="fas fa-clock me-1"></i>
                        {blog.readTime}
                      </small>
                    </div>
                    <h5 className="card-title font-weight-bold mb-3">
                      <Link to={`/blog/${blog.id}`} className="text-decoration-none text-dark">
                        {blog.title}
                      </Link>
                    </h5>
                    <p className="card-text text-muted mb-4 flex-grow-1">
                      {blog.excerpt}
                    </p>
                    <Link 
                      to={`/blog/${blog.id}`} 
                      className="btn btn-outline-primary btn-sm align-self-start"
                    >
                      Read More <i className="fas fa-arrow-right ms-1"></i>
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <div className="row">
              <div className="col-lg-12 text-center py-5">
                <i className="fas fa-search fa-3x text-muted mb-3"></i>
                <h4 className="text-muted">No blogs found</h4>
                <p className="text-muted">Try selecting a different category or check back later for new content.</p>
              </div>
            </div>
          )}

          {/* Pagination */}
          {filteredBlogs.length > 0 && (
            <div className="row mt-5">
              <div className="col-lg-12">
                <nav aria-label="Blog pagination">
                  <ul className="pagination justify-content-center">
                    <li className="page-item disabled">
                      <span className="page-link">Previous</span>
                    </li>
                    <li className="page-item active">
                      <span className="page-link">1</span>
                    </li>
                    <li className="page-item">
                      <button className="page-link" type="button">2</button>
                    </li>
                    <li className="page-item">
                      <button className="page-link" type="button">3</button>
                    </li>
                    <li className="page-item">
                      <button className="page-link" type="button">Next</button>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="section bg-primary text-white">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h3 className="font-weight-bold mb-2">Stay Updated with Financial Tips</h3>
              <p className="mb-0 opacity-75">
                Subscribe to our newsletter and get the latest financial insights, loan tips, 
                and industry updates delivered directly to your inbox.
              </p>
            </div>
            <div className="col-lg-6">
              <form className="d-flex gap-2">
                <input 
                  type="email" 
                  className="form-control form-control-lg" 
                  placeholder="Enter your email address"
                  required
                />
                <button type="submit" className="btn btn-light btn-lg px-4">
                  Subscribe
                </button>
              </form>
              <small className="opacity-75 mt-2 d-block">
                <i className="fas fa-lock me-1"></i>
                We respect your privacy. Unsubscribe at any time.
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="section bg-light">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="font-weight-bold">Popular Financial Topics</h2>
              <p className="lead">Explore our most read articles and trending topics</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <i className="fas fa-calculator fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">EMI Calculators</h5>
                  <p className="mb-3">Learn how to calculate EMIs and plan your loan repayments effectively.</p>
                  <button type="button" className="btn btn-outline-primary btn-sm">Explore</button>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <i className="fas fa-chart-line fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Credit Score</h5>
                  <p className="mb-3">Understand credit scores and discover ways to improve your creditworthiness.</p>
                  <button type="button" className="btn btn-outline-primary btn-sm">Explore</button>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <i className="fas fa-piggy-bank fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Investment Tips</h5>
                  <p className="mb-3">Smart investment strategies and financial planning advice for your future.</p>
                  <button type="button" className="btn btn-outline-primary btn-sm">Explore</button>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 mb-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <i className="fas fa-building fa-3x text-primary mb-3"></i>
                  <h5 className="font-weight-bold mb-3">Business Finance</h5>
                  <p className="mb-3">Comprehensive guides on business loans, funding, and financial management.</p>
                  <button type="button" className="btn btn-outline-primary btn-sm">Explore</button>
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
              <h3 className="font-weight-bold text-white mb-2">Need Financial Assistance?</h3>
              <p className="text-white opacity-75 mb-0">
                Our expert team is here to help you with personalized loan solutions. 
                Get started with your loan application today.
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

export default Blogs;
