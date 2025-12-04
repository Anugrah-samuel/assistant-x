import React, { useState } from 'react';
import { Lightbulb, Clock, MapPin, DollarSign, Star } from 'lucide-react';
import { mockSuggestions } from '../data/mockData';

const SuggestionsFeed = ({ user, onAddNotification }) => {
  const [suggestions] = useState(mockSuggestions);
  const [filter, setFilter] = useState('all');

  const handleAction = (suggestion, action) => {
    onAddNotification({
      type: 'success',
      title: `${action} scheduled!`,
      message: `"${suggestion.title}" has been added to your plans.`
    });
  };

  const filteredSuggestions = suggestions.filter(s => 
    filter === 'all' || s.type === filter
  );

  return (
    <div className="suggestions-feed">
      <div className="container">
        <div className="page-header">
          <h1><Lightbulb size={24} />Smart Suggestions</h1>
          <p>Personalized recommendations just for you</p>
        </div>

        <div className="filters">
          {['all', 'wellness', 'food', 'productivity', 'finance'].map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="suggestions-grid">
          {filteredSuggestions.map(suggestion => (
            <div key={suggestion.id} className="suggestion-card">
              <div className="suggestion-header">
                <h3>{suggestion.title}</h3>
                <span className={`priority ${suggestion.priority}`}>
                  {suggestion.priority}
                </span>
              </div>
              
              <p className="description">{suggestion.description}</p>
              
              <div className="suggestion-details">
                <div className="detail">
                  <MapPin size={16} />
                  <span>{suggestion.location}</span>
                </div>
                <div className="detail">
                  <DollarSign size={16} />
                  <span>{suggestion.estimatedCost}</span>
                </div>
                {suggestion.rating && (
                  <div className="detail">
                    <Star size={16} />
                    <span>{suggestion.rating}</span>
                  </div>
                )}
              </div>

              <div className="suggestion-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => handleAction(suggestion, suggestion.action)}
                >
                  {suggestion.action}
                </button>
                <button 
                  className="btn btn-ghost"
                  onClick={() => handleAction(suggestion, 'Remind me later')}
                >
                  <Clock size={16} />
                  Later
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .suggestions-feed { padding: 2rem 0; }
        .page-header { margin-bottom: 2rem; }
        .page-header h1 { display: flex; align-items: center; gap: 0.5rem; font-size: 2rem; margin-bottom: 0.5rem; }
        .page-header p { color: var(--text-secondary); }
        .filters { display: flex; gap: 0.5rem; margin-bottom: 2rem; flex-wrap: wrap; }
        .filter-btn { padding: 0.5rem 1rem; border: 1px solid var(--border); background: var(--surface); border-radius: var(--radius); cursor: pointer; }
        .filter-btn.active { background: var(--primary-color); color: white; }
        .suggestions-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 1.5rem; }
        .suggestion-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.5rem; transition: transform 0.2s; }
        .suggestion-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
        .suggestion-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; }
        .suggestion-header h3 { font-size: 1.25rem; margin: 0; }
        .priority { padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.75rem; font-weight: 500; }
        .priority.high { background: rgb(239 68 68 / 0.1); color: var(--error); }
        .priority.medium { background: rgb(245 158 11 / 0.1); color: var(--warning); }
        .priority.low { background: rgb(16 185 129 / 0.1); color: var(--success); }
        .description { color: var(--text-secondary); margin-bottom: 1rem; line-height: 1.5; }
        .suggestion-details { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
        .detail { display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; color: var(--text-secondary); }
        .suggestion-actions { display: flex; gap: 1rem; }
        .suggestion-actions .btn { flex: 1; }
      `}</style>
    </div>
  );
};

export default SuggestionsFeed;