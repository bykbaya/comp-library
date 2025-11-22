import React, { createContext, useContext, useState } from 'react';

const SubscriptionContext = createContext();

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider = ({ children }) => {
  // Mock subscription state - in real app, this would come from API/user auth
  const [subscription, setSubscription] = useState({
    isActive: false, // Set to true to test with subscription
    plan: null, // 'basic', 'pro', 'enterprise'
    expiresAt: null,
  });

  const hasAccess = (componentId) => {
    if (subscription.isActive) {
      if (subscription.plan === 'basic') {
        // Basic plan has access to first 5 components
        const basicComponents = ['cosmic-robot', 'coin', 'git-flow', 'docker-flow', 'npm-flow'];
        return basicComponents.includes(componentId);
      }
      // Pro and Enterprise have access to all
      return true;
    }
    return false;
  };

  const upgradeSubscription = (plan) => {
    setSubscription({
      isActive: true,
      plan,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    });
  };

  const value = {
    subscription,
    hasAccess,
    upgradeSubscription,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};