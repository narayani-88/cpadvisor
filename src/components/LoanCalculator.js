import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const LoanCalculator = () => {
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [loanPeriod, setLoanPeriod] = useState(5);
  const [interestRate, setInterestRate] = useState(12);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayable, setTotalPayable] = useState(0);

  const calculateLoanDetails = (p, r, emi) => {
    let totalInterest = 0;
    let principal = p;
    
    while (principal > 0) {
      let interest = parseFloat(principal) * parseFloat(r);
      principal = parseFloat(principal) - (parseFloat(emi) - interest);
      totalInterest += interest;
    }
    
    return totalInterest;
  };

  const displayDetails = () => {
    let r = parseFloat(interestRate) / 1200;
    let n = parseFloat(loanPeriod) * 12;
    let num = parseFloat(loanAmount) * r * Math.pow(1 + r, n);
    let denom = Math.pow(1 + r, n) - 1;
    let calculatedEmi = parseFloat(num) / parseFloat(denom);
    let payableInterest = calculateLoanDetails(loanAmount, r, calculatedEmi);
    
    setEmi(calculatedEmi);
    setTotalInterest(payableInterest);
    setTotalPayable(parseFloat(loanAmount) + parseFloat(payableInterest));
  };

  useEffect(() => {
    displayDetails();
  }, [loanAmount, loanPeriod, interestRate]); // eslint-disable-line react-hooks/exhaustive-deps

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const chartData = {
    labels: ['Principal', 'Interest'],
    datasets: [{
      label: 'Loan Details',
      data: [loanAmount, totalInterest],
      backgroundColor: ['rgb(54, 162, 235)', 'rgb(255, 99, 132)'],
      hoverOffset: 4
    }]
  };

  const chartOptions = {
    plugins: {
      title: {
        display: true,
        text: 'Payment Breakup'
      }
    },
    responsive: true,
    maintainAspectRatio: true
  };

  return (
    <section className="section section-height-3 m-0 border-0 m-0" style={{ backgroundColor: '#faf5ea' }}>
      <div className="container">
        <h3 className="text-right fw-bold appear-animation" data-appear-animation="fadeInUpShorter">
          EMI Calculator
        </h3>
        <div className="row">
          <div className="col-md-7">
            <div className="details position-relative appear-animation h-100 d-flex flex-column justify-content-around" 
                 data-appear-animation="fadeInUpShorter" data-appear-animation-delay="300">
              
              {/* Loan Amount */}
              <div className="mb-4">
                <div className="d-flex justify-content-center pb-2">
                  <div className="input-group input-group-sm w-auto">
                    <span className="input-group-text">Amount</span>
                    <input 
                      type="text" 
                      className="form-control text-center" 
                      value={loanAmount.toLocaleString('en-IN')}
                      onChange={(e) => setLoanAmount(parseInt(e.target.value.replace(/,/g, '')) || 0)}
                    />
                    <span className="input-group-text">₹</span>
                  </div>
                </div>
                <input 
                  type="range" 
                  className="form-range w-100" 
                  min="50000" 
                  max="10000000" 
                  step="5000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(parseInt(e.target.value))}
                />
              </div>

              {/* Loan Period */}
              <div className="mb-4">
                <div className="d-flex justify-content-center pb-2">
                  <div className="input-group input-group-sm w-auto">
                    <span className="input-group-text">Period</span>
                    <input 
                      type="text" 
                      className="form-control text-center" 
                      value={loanPeriod}
                      onChange={(e) => setLoanPeriod(parseFloat(e.target.value) || 0)}
                    />
                    <span className="input-group-text">Years</span>
                  </div>
                </div>
                <input 
                  type="range" 
                  className="form-range w-100" 
                  min="0.5" 
                  max="30" 
                  step="0.5"
                  value={loanPeriod}
                  onChange={(e) => setLoanPeriod(parseFloat(e.target.value))}
                />
              </div>

              {/* Interest Rate */}
              <div className="mb-4">
                <div className="d-flex justify-content-center pb-2">
                  <div className="input-group input-group-sm w-auto">
                    <span className="input-group-text">Interest</span>
                    <input 
                      type="text" 
                      className="form-control text-center" 
                      value={interestRate}
                      onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
                    />
                    <span className="input-group-text">%</span>
                  </div>
                </div>
                <input 
                  type="range" 
                  className="form-range w-100" 
                  min="1" 
                  max="40" 
                  step="0.01"
                  value={interestRate}
                  onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="col-md-5 appear-animation" data-appear-animation="fadeInUpShorter" data-appear-animation-delay="500">
            <p className="mb-3 mt-0 text-center" style={{ fontSize: '12px' }}>
              Monthly Payable:<br />
              <span style={{ color: '#130f31', fontSize: '25px' }}>
                {formatCurrency(emi)}/mo
              </span>
            </p>
            
            <div className="pieChart-container px-5">
              <Doughnut data={chartData} options={chartOptions} />
            </div>
            
            <div className="loan-details d-flex flex-column flex-md-row justify-content-around mb-4">
              <div className="chart-details d-flex flex-column align-items-end">
                <span className="d-block">Total Interest</span>
                <span className="d-block fs-5 text-dark font-weight-semibold">
                  {formatCurrency(totalInterest)}
                </span>
              </div>
              <div className="chart-details d-flex flex-column align-items-end">
                <span className="d-block">Total Payable</span>
                <span className="d-block fs-5 text-dark font-weight-semibold">
                  {formatCurrency(totalPayable)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoanCalculator;
