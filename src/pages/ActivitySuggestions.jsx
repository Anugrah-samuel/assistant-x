import React, { useState } from 'react';
import { MapPin, Clock, DollarSign, Users, Filter } from 'lucide-react';
import { mockActivities } from '../data/mockData';

const ActivitySuggestions = ({ user, onAddNotification }) => {
  const [activities] = useState(mockActivities);
  const [filters, setFilters] = useState({
    category: 'all',
    type: 'all',
    suitable: 'all'
  });

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleAddToPlan = (activity) => {
    onAddNotification({
      type: 'success',
      title: 'Added to weekend plan!',
      message: `"${activity.title}" has been added to your weekend activities.`
    });
  };

  const filteredActivities = activities.filter(activity => {
    return (
      (filters.category === 'all' || activity.category === filters.category) &&
      (filters.type === 'all' || activity.type === filters.type) &&
      (filters.suitable === 'all' || activity.suitable.includes(filters.suitable))
    );
  });

  const categories = [...new Set(activities.map(a => a.category))];
  const suitableOptions = ['solo', 'couple', 'friends', 'family'];

  return (
    <div className="activity-suggestions">
      <div className="container">
        <div className="page-header">
          <h1><MapPin size={24} />Weekend Activities</h1>
          <p>Discover exciting activities for your free time</p>
        </div>

        <div className="filters-section">
          <div className="filter-group">
            <label><Filter size={16} />Category:</label>
            <select 
              value={filters.category}
              onChange={e => handleFilterChange('category', e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Type:</label>
            <select 
              value={filters.type}
              onChange={e => handleFilterChange('type', e.target.value)}
              className="filter-select"
            >
              <option value="all">All Types</option>
              <option value="indoor">Indoor</option>
              <option value="outdoor">Outdoor</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Suitable for:</label>
            <select 
              value={filters.suitable}
              onChange={e => handleFilterChange('suitable', e.target.value)}
              className="filter-select"
            >
              <option value="all">Anyone</option>
              {suitableOptions.map(option => (
                <option key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="activities-grid">
          {filteredActivities.map(activity => (
            <div key={activity.id} className="activity-card">
              <div className="activity-header">
                <div className="activity-icon">{activity.image}</div>
                <div className="activity-basic-info">
                  <h3>{activity.title}</h3>
                  <p className="category">{activity.category}</p>
                </div>
              </div>

              <p className="description">{activity.description}</p>

              <div className="activity-details">
                <div className="detail">
                  <MapPin size={16} />
                  <span>{activity.location}</span>
                </div>
                <div className="detail">
                  <Clock size={16} />
                  <span>{activity.duration}</span>
                </div>
                <div className="detail">
                  <DollarSign size={16} />
                  <span>{activity.cost}</span>
                </div>
                {activity.rating && (
                  <div className="detail">
                    <span className="rating">⭐ {activity.rating}</span>
                  </div>
                )}
              </div>

              <div className="suitable-tags">
                <Users size={14} />
                <div className="tags">
                  {activity.suitable.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="activity-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => handleAddToPlan(activity)}
                >
                  Add to Weekend Plan
                </button>
                <button className="btn btn-ghost">
                  Share with Friends
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <div className="empty-state">
            <p>No activities match your current filters.</p>
            <button 
              className="btn btn-secondary"
              onClick={() => setFilters({ category: 'all', type: 'all', suitable: 'all' })}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        .activity-suggestions { padding: 2rem 0; }
        .page-header { margin-bottom: 2rem; }
        .page-header h1 { display: flex; align-items: center; gap: 0.5rem; font-size: 2rem; margin-bottom: 0.5rem; }
        .page-header p { color: var(--text-secondary); }
        .filters-section { display: flex; gap: 2rem; margin-bottom: 2rem; padding: 1rem; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); flex-wrap: wrap; }
        .filter-group { display: flex; align-items: center; gap: 0.5rem; }
        .filter-group label { display: flex; align-items: center; gap: 0.25rem; font-weight: 500; white-space: nowrap; }
        .filter-select { padding: 0.5rem; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); }
        .activities-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 1.5rem; }
        .activity-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.5rem; transition: transform 0.2s; }
        .activity-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
        .activity-header { display: flex; align-items: flex-start; gap: 1rem; margin-bottom: 1rem; }
        .activity-icon { font-size: 2rem; }
        .activity-basic-info h3 { margin-bottom: 0.25rem; }
        .category { color: var(--text-secondary); font-size: 0.875rem; text-transform: capitalize; }
        .description { color: var(--text-secondary); line-height: 1.5; margin-bottom: 1rem; }
        .activity-details { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
        .detail { display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; color: var(--text-secondary); }
        .rating { color: var(--warning); font-weight: 500; }
        .suitable-tags { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; }
        .tags { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .tag { background: var(--border-light); padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.75rem; }
        .activity-actions { display: flex; gap: 1rem; }
        .activity-actions .btn { flex: 1; }
        .empty-state { text-align: center; padding: 3rem; color: var(--text-secondary); }
        @media (max-width: 768px) {
          .filters-section { flex-direction: column; gap: 1rem; }
          .activities-grid { grid-template-columns: 1fr; }
          .activity-actions { flex-direction: column; }
        }
      `}</style>
    </div>
  );
};

export default ActivitySuggestions;