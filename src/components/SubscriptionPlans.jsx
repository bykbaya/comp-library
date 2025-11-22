import React, { useState } from 'react';
import './SubscriptionPlans.css';

const SubscriptionPlans = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro');

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$29',
      period: 'one-time',
      description: 'Perfect for individual developers and small projects',
      features: [
        'Access to 5 premium components',
        'Basic documentation',
        'Community support',
        'Commercial use license',
        '1-year updates'
      ],
      popular: false,
      cta: 'Get Basic Access'
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$99',
      period: 'per month',
      description: 'Ideal for teams and growing businesses',
      features: [
        'Access to all 25+ components',
        'Complete documentation & examples',
        'Priority email support',
        'Commercial use license',
        'Unlimited projects',
        'Custom component requests (2/month)',
        'Advanced integration guides',
        'Private Discord community'
      ],
      popular: true,
      cta: 'Start Pro Trial'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '$299',
      period: 'per month',
      description: 'For large teams and enterprise deployments',
      features: [
        'Everything in Pro',
        'White-label licensing',
        'Dedicated success manager',
        'Custom component development',
        'On-premise deployment options',
        'Advanced security features',
        'SLA guarantees',
        'Custom training sessions'
      ],
      popular: false,
      cta: 'Contact Sales'
    }
  ];

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
  };

  const handleSubscribe = (planId) => {
    // Mock subscription logic - in real app, integrate with payment processor
    alert(`Subscribing to ${planId} plan! (This would integrate with Stripe/PayPal)`);
  };

  return (
    <div className="subscription-plans">
      <div className="plans-header">
        <h1>Choose Your Plan</h1>
        <p className="plans-subtitle">
          Unlock premium components and elevate your development workflow with our subscription plans
        </p>
      </div>

      <div className="plans-grid">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`plan-card ${plan.popular ? 'popular' : ''} ${selectedPlan === plan.id ? 'selected' : ''}`}
            onClick={() => handlePlanSelect(plan.id)}
          >
            {plan.popular && <div className="popular-badge">Most Popular</div>}

            <div className="plan-header">
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                <span className="price">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>
            </div>

            <p className="plan-description">{plan.description}</p>

            <ul className="plan-features">
              {plan.features.map((feature, index) => (
                <li key={index} className="feature-item">
                  <span className="feature-check">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              className={`plan-cta ${plan.id === 'enterprise' ? 'secondary' : 'primary'}`}
              onClick={(e) => {
                e.stopPropagation();
                handleSubscribe(plan.id);
              }}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      <div className="plans-footer">
        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>Can I cancel anytime?</h4>
              <p>Yes, you can cancel your subscription at any time. You'll retain access until the end of your billing period.</p>
            </div>
            <div className="faq-item">
              <h4>Do you offer refunds?</h4>
              <p>We offer a 30-day money-back guarantee for all subscription plans.</p>
            </div>
            <div className="faq-item">
              <h4>What's included in downloads?</h4>
              <p>Source code, documentation, usage examples, and integration guides for all unlocked components.</p>
            </div>
            <div className="faq-item">
              <h4>Can I use commercially?</h4>
              <p>Yes, all plans include commercial use licenses for the components you have access to.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;