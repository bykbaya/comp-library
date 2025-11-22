import React from 'react';
import { useNavigate } from 'react-router-dom';
import './PaywallModal.css';

const PaywallModal = ({ isOpen, onClose, componentName }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleUpgrade = () => {
    navigate('/pricing');
    onClose();
  };

  const handleClose = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="paywall-modal-overlay" onClick={handleClose}>
      <div className="paywall-modal">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="modal-header">
          <div className="modal-icon">🔒</div>
          <h2>Premium Component Access</h2>
          <p>Unlock <strong>{componentName}</strong> and more premium components</p>
        </div>

        <div className="modal-content">
          <div className="access-benefits">
            <h3>What you'll get:</h3>
            <ul>
              <li>✅ Full source code for {componentName}</li>
              <li>✅ Complete documentation & examples</li>
              <li>✅ Commercial use license</li>
              <li>✅ Access to all 25+ premium components</li>
              <li>✅ Priority support & updates</li>
            </ul>
          </div>

          <div className="pricing-preview">
            <div className="plan-option">
              <h4>Pro Plan</h4>
              <div className="plan-price">
                <span className="price">$99</span>
                <span className="period">/month</span>
              </div>
              <p>Access to everything + priority support</p>
            </div>

            <div className="plan-option basic">
              <h4>Basic Plan</h4>
              <div className="plan-price">
                <span className="price">$29</span>
                <span className="period">one-time</span>
              </div>
              <p>Access to 5 components + 1 year updates</p>
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>
            Maybe Later
          </button>
          <button className="btn-primary" onClick={handleUpgrade}>
            View Plans & Subscribe
          </button>
        </div>

        <div className="modal-footer">
          <p>
            💡 <strong>Free for open source:</strong> Contact us for free access if your project is open source
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaywallModal;