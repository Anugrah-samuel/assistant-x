import React, { useState } from 'react';
import { CreditCard, TrendingUp, Calendar, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { mockSubscriptions, mockSpendingData } from '../data/mockData';

const SubscriptionManager = ({ user, onAddNotification }) => {
  const [subscriptions, setSubscriptions] = useState(mockSubscriptions);
  const [showAddForm, setShowAddForm] = useState(false);

  const totalMonthly = subscriptions
    .filter(s => s.billingCycle === 'monthly' && s.status === 'active')
    .reduce((sum, s) => sum + s.cost, 0);

  const totalYearly = subscriptions
    .filter(s => s.billingCycle === 'yearly' && s.status === 'active')
    .reduce((sum, s) => sum + s.cost, 0);

  const handleCancelSubscription = (id) => {
    setSubscriptions(prev => 
      prev.map(sub => 
        sub.id === id ? { ...sub, status: 'cancelled' } : sub
      )
    );
    onAddNotification({
      type: 'warning',
      title: 'Subscription cancelled',
      message: 'Your subscription has been marked for cancellation.'
    });
  };

  return (
    <div className="subscription-manager">
      <div className="container">
        <div className="page-header">
          <h1><CreditCard size={24} />Subscription Manager</h1>
          <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
            <Plus size={16} />Add Subscription
          </button>
        </div>

        <div className="overview-cards">
          <div className="overview-card">
            <h3>Monthly Total</h3>
            <div className="amount">${totalMonthly.toFixed(2)}</div>
          </div>
          <div className="overview-card">
            <h3>Yearly Total</h3>
            <div className="amount">${totalYearly.toFixed(2)}</div>
          </div>
          <div className="overview-card">
            <h3>Active Subscriptions</h3>
            <div className="amount">{subscriptions.filter(s => s.status === 'active').length}</div>
          </div>
        </div>

        <div className="content-grid">
          <div className="chart-section">
            <h3><TrendingUp size={20} />Spending Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={mockSpendingData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Bar dataKey="amount" fill="var(--primary-color)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="subscriptions-list">
            <h3>Your Subscriptions</h3>
            {subscriptions.map(sub => (
              <div key={sub.id} className={`subscription-card ${sub.status}`}>
                <div className="sub-info">
                  <h4>{sub.name}</h4>
                  <p>{sub.description}</p>
                  <div className="sub-meta">
                    <span className="category">{sub.category}</span>
                    <span className="billing">${sub.cost}/{sub.billingCycle}</span>
                  </div>
                  <div className="next-billing">
                    <Calendar size={14} />
                    Next: {sub.nextBilling.toLocaleDateString()}
                  </div>
                </div>
                <div className="sub-actions">
                  <button 
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleCancelSubscription(sub.id)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .subscription-manager { padding: 2rem 0; }
        .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .page-header h1 { display: flex; align-items: center; gap: 0.5rem; font-size: 2rem; }
        .overview-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
        .overview-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.5rem; text-align: center; }
        .overview-card h3 { margin-bottom: 0.5rem; color: var(--text-secondary); }
        .amount { font-size: 2rem; font-weight: 700; color: var(--primary-color); }
        .content-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        .chart-section { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.5rem; }
        .chart-section h3 { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; }
        .subscriptions-list { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.5rem; }
        .subscriptions-list h3 { margin-bottom: 1rem; }
        .subscription-card { border: 1px solid var(--border-light); border-radius: var(--radius); padding: 1rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: flex-start; }
        .subscription-card.cancelled { opacity: 0.5; }
        .subscription-card.trial { border-left: 4px solid var(--warning); }
        .sub-info h4 { margin-bottom: 0.25rem; }
        .sub-info p { color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 0.5rem; }
        .sub-meta { display: flex; gap: 1rem; font-size: 0.75rem; margin-bottom: 0.5rem; }
        .category { background: var(--border-light); padding: 0.25rem 0.5rem; border-radius: 4px; }
        .billing { font-weight: 600; color: var(--primary-color); }
        .next-billing { display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; color: var(--text-muted); }
        .btn-sm { padding: 0.5rem 1rem; font-size: 0.8rem; }
        @media (max-width: 768px) {
          .content-grid { grid-template-columns: 1fr; }
          .overview-cards { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default SubscriptionManager;