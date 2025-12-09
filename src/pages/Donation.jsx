import React, { useState } from 'react';
import { FaGift, FaCreditCard, FaPaypal, FaUniversity, FaLock } from 'react-icons/fa';
import '../styles/Donation.css';

const Donation = () => {
  const [donationAmount, setDonationAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const donationTiers = [
    { amount: 25, label: 'Supporter' },
    { amount: 50, label: 'Friend' },
    { amount: 100, label: 'Patron' },
    { amount: 250, label: 'Benefactor' },
    { amount: 500, label: 'Champion' },
    { amount: 1000, label: 'Visionary' }
  ];

  const handleDonationSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  const handleCustomAmount = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    setDonationAmount(value);
  };

  if (isSuccess) {
    return (
      <div className="donation-success">
        <div className="success-container">
          <div className="success-icon">✓</div>
          <h2>Thank You for Your Generous Donation!</h2>
          <p>Your support helps us continue our mission and make a difference.</p>
          <p>A receipt has been sent to your email.</p>
          <button 
            className="btn btn-primary" 
            onClick={() => {
              setIsSuccess(false);
              setDonationAmount('');
            }}
          >
            Make Another Donation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="donation-page">
      <div className="donation-hero">
        <div className="ccontainer">
          <h1>Support Our Mission</h1>
          <p>Your generous contribution helps us continue to provide exceptional education and opportunities to students.</p>
        </div>
      </div>

      <div className="container">
        <div className="donation-container">
          <div className="donation-form-container">
            <div className="donation-card">
              <h2>Make a Donation</h2>
              
              <form onSubmit={handleDonationSubmit}>
                <div className="form-group">
                  <label>Select an amount</label>
                  <div className="amount-options">
                    {donationTiers.map((tier, index) => (
                      <button
                        key={index}
                        type="button"
                        className={`amount-option ${donationAmount === tier.amount.toString() ? 'active' : ''}`}
                        onClick={() => setDonationAmount(tier.amount.toString())}
                      >
                        <span className="currency">$</span>
                        <span className="amount">{tier.amount}</span>
                        <span className="tier">{tier.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="customAmount" >Or enter a custom amount</label>
                  <div className="input-with-icon">
                    <span className="input-icon">$</span>
                    <input
                      type="text"
                      id="customAmount"
                      value={donationAmount}
                      onChange={handleCustomAmount}
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Select payment method</label>
                  <div className="payment-methods">
                    <button
                      type="button"
                      className={`payment-method ${paymentMethod === 'creditCard' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('creditCard')}
                    >
                      <FaCreditCard className="payment-icon" />
                      <span>Credit Card</span>
                    </button>
                    <button
                      type="button"
                      className={`payment-method ${paymentMethod === 'paypal' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('paypal')}
                    >
                      <FaPaypal className="payment-icon" />
                      <span>PayPal</span>
                    </button>
                  </div>
                </div>

                {paymentMethod === 'creditCard' && (
                  <div className="credit-card-form">
                    <div className="form-group">
                      <input
                        type="text"
                        placeholder="Cardholder Name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        placeholder="Card Number"
                        maxLength="19"
                        required
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          maxLength="5"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <input
                          type="text"
                          placeholder="CVV"
                          maxLength="4"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="paypal-note">
                    <p>You will be redirected to PayPal to complete your donation.</p>
                  </div>
                )}

                <div className="donation-options">
                  <label className="checkbox-container">
                    Make this a monthly donation
                    <input type="checkbox" />
                    <span className="checkmark"></span>
                  </label>
                  <label className="checkbox-container">
                    Make this donation anonymous
                    <input type="checkbox" />
                    <span className="checkmark"></span>
                  </label>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary btn-donate"
                  disabled={!donationAmount || isProcessing}
                >
                  {isProcessing ? 'Processing...' : `Donate $${donationAmount || '0'}`}
                </button>

                <div className="secure-payment">
                  <FaLock className="lock-icon" />
                  <span>Secure Payment</span>
                  <span className="divider">•</span>
                  <span>All donations are tax-deductible</span>
                </div>
              </form>
            </div>
          </div>

          <div className="donation-sidebar">
            <div className="impact-card">
              <h3>Your Impact</h3>
              <div className="impact-item">
                <div className="impact-icon">
                  <FaGift />
                </div>
                <div className="impact-text">
                  <h4>Scholarships</h4>
                  <p>Help deserving students achieve their academic dreams with financial support.</p>
                </div>
              </div>
              <div className="impact-item">
                <div className="impact-icon">
                  <FaUniversity />
                </div>
                <div className="impact-text">
                  <h4>Campus Improvements</h4>
                  <p>Contribute to modern facilities and resources for an enhanced learning environment.</p>
                </div>
              </div>
              <div className="impact-item">
                <div className="impact-icon">
                  <FaGift />
                </div>
                <div className="impact-text">
                  <h4>Research Funding</h4>
                  <p>Support groundbreaking research that addresses global challenges.</p>
                </div>
              </div>
            </div>

            <div className="tax-info">
              <h4>Tax Information</h4>
              <p>Your donation is tax-deductible to the fullest extent allowed by law. Our Tax ID: 12-3456789</p>
              <a href="/tax-info" className="learn-more">Learn more about tax benefits</a>
            </div>
          </div>
        </div>

        <div className="other-ways">
          <h2>Other Ways to Give</h2>
          <div className="giving-options">
            <div className="giving-option">
              <h3>Matching Gifts</h3>
              <p>Double your impact through your employer's matching gift program.</p>
              <a href="/matching-gifts" className="btn btn-outline">Learn More</a>
            </div>
            <div className="giving-option">
              <h3>Planned Giving</h3>
              <p>Include us in your will or trust to create a lasting legacy.</p>
              <a href="/planned-giving" className="btn btn-outline">Learn More</a>
            </div>
            <div className="giving-option">
              <h3>Stock Donations</h3>
              <p>Donate stocks, bonds, or mutual funds and receive tax benefits.</p>
              <a href="/stock-donations" className="btn btn-outline">Learn More</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donation;