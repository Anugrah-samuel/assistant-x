import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckSquare, 
  Plus, 
  Calendar, 
  Lightbulb, 
  Mail, 
  MapPin,
  Smile,
  Meh,
  Frown,
  TrendingUp,
  Bell
} from 'lucide-react';
import { mockTasks, mockSuggestions, mockMoodData } from '../data/mockData';

const Dashboard = ({ user, onAddNotification }) => {
  const [tasks, setTasks] = useState([]);
  const [todayMood, setTodayMood] = useState(null);
  const [quickStats, setQuickStats] = useState({
    tasksToday: 0,
    tasksCompleted: 0,
    suggestions: 0
  });

  useEffect(() => {
    // API call to load today's tasks here
    const today = new Date().toDateString();
    const todayTasks = mockTasks.filter(task => 
      task.dueDate.toDateString() === today
    );
    setTasks(todayTasks);

    // Calculate quick stats
    setQuickStats({
      tasksToday: todayTasks.length,
      tasksCompleted: todayTasks.filter(task => task.completed).length,
      suggestions: mockSuggestions.filter(s => s.priority === 'high' || s.priority === 'medium').length
    });
  }, []);

  const handleTaskToggle = (taskId) => {
    // API call to update task status here
    setTasks(prev => 
      prev.map(task => 
        task.id === taskId 
          ? { ...task, completed: !task.completed }
          : task
      )
    );

    const task = tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      onAddNotification({
        type: 'success',
        title: 'Task completed! 🎉',
        message: `Great job completing "${task.title}"`
      });
    }
  };

  const handleMoodSelection = (mood, rating) => {
    setTodayMood({ mood, rating, date: new Date().toISOString().split('T')[0] });
    // API call to save mood data here
    onAddNotification({
      type: 'success',
      title: 'Mood logged!',
      message: `Thanks for sharing how you're feeling today.`
    });
  };

  const getMoodIcon = (moodType) => {
    switch (moodType) {
      case 'happy':
      case 'great':
        return <Smile className="mood-icon happy" />;
      case 'good':
      case 'neutral':
        return <Meh className="mood-icon neutral" />;
      case 'sad':
      case 'bad':
        return <Frown className="mood-icon sad" />;
      default:
        return <Meh className="mood-icon neutral" />;
    }
  };

  const todaysSuggestions = mockSuggestions.slice(0, 3);

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="welcome-message">
            <h1>Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, {user.name}! 👋</h1>
            <p>Here's what's happening today</p>
          </div>
          <div className="quick-stats">
            <div className="stat-card">
              <div className="stat-number">{quickStats.tasksToday}</div>
              <div className="stat-label">Tasks Today</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{quickStats.tasksCompleted}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{quickStats.suggestions}</div>
              <div className="stat-label">Suggestions</div>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          {/* Today's Tasks */}
          <div className="dashboard-card tasks-card">
            <div className="card-header">
              <h3>
                <CheckSquare size={20} />
                Today's Schedule
              </h3>
              <Link to="/tasks" className="btn btn-ghost">
                View All
              </Link>
            </div>
            <div className="tasks-list">
              {tasks.length > 0 ? (
                tasks.map(task => (
                  <div 
                    key={task.id} 
                    className={`task-item ${task.completed ? 'completed' : ''}`}
                  >
                    <label className="task-checkbox">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleTaskToggle(task.id)}
                      />
                      <span className="checkmark"></span>
                    </label>
                    <div className="task-content">
                      <div className="task-title">{task.title}</div>
                      <div className="task-category">{task.category}</div>
                    </div>
                    <div className={`task-priority ${task.priority}`}>
                      {task.priority}
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <p>No tasks for today! 🎉</p>
                  <Link to="/tasks" className="btn btn-primary">
                    <Plus size={16} />
                    Add Task
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="dashboard-card quick-actions-card">
            <div className="card-header">
              <h3>Quick Actions</h3>
            </div>
            <div className="quick-actions">
              <Link to="/tasks" className="quick-action">
                <Plus size={24} />
                <span>Add Task</span>
              </Link>
              <Link to="/email" className="quick-action">
                <Mail size={24} />
                <span>Generate Email</span>
              </Link>
              <Link to="/activities" className="quick-action">
                <MapPin size={24} />
                <span>Find Activities</span>
              </Link>
              <Link to="/subscriptions" className="quick-action">
                <Bell size={24} />
                <span>Set Reminder</span>
              </Link>
            </div>
          </div>

          {/* Recommended Services */}
          <div className="dashboard-card suggestions-card">
            <div className="card-header">
              <h3>
                <Lightbulb size={20} />
                Smart Suggestions
              </h3>
              <Link to="/suggestions" className="btn btn-ghost">
                View All
              </Link>
            </div>
            <div className="suggestions-list">
              {todaysSuggestions.map(suggestion => (
                <div key={suggestion.id} className="suggestion-item">
                  <div className="suggestion-content">
                    <div className="suggestion-title">{suggestion.title}</div>
                    <div className="suggestion-description">{suggestion.description}</div>
                    <div className="suggestion-meta">
                      <span className="suggestion-location">{suggestion.location}</span>
                      <span className="suggestion-cost">{suggestion.estimatedCost}</span>
                    </div>
                  </div>
                  <button className="btn btn-primary btn-sm">
                    {suggestion.action}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Mood Tracker */}
          <div className="dashboard-card mood-card">
            <div className="card-header">
              <h3>How are you feeling today?</h3>
            </div>
            {todayMood ? (
              <div className="mood-logged">
                <div className="mood-display">
                  {getMoodIcon(todayMood.mood)}
                  <span>You're feeling {todayMood.mood} today!</span>
                </div>
                <div className="mood-trend">
                  <TrendingUp size={16} />
                  <span>View mood history</span>
                </div>
              </div>
            ) : (
              <div className="mood-selector">
                <button 
                  className="mood-button"
                  onClick={() => handleMoodSelection('great', 9)}
                >
                  <Smile size={32} />
                  <span>Great</span>
                </button>
                <button 
                  className="mood-button"
                  onClick={() => handleMoodSelection('good', 7)}
                >
                  <Meh size={32} />
                  <span>Good</span>
                </button>
                <button 
                  className="mood-button"
                  onClick={() => handleMoodSelection('sad', 3)}
                >
                  <Frown size={32} />
                  <span>Not Great</span>
                </button>
              </div>
            )}
          </div>

          {/* Weekly Overview */}
          <div className="dashboard-card overview-card">
            <div className="card-header">
              <h3>
                <Calendar size={20} />
                This Week
              </h3>
            </div>
            <div className="weekly-overview">
              <div className="overview-item">
                <div className="overview-number">12</div>
                <div className="overview-label">Tasks Due</div>
              </div>
              <div className="overview-item">
                <div className="overview-number">3</div>
                <div className="overview-label">Appointments</div>
              </div>
              <div className="overview-item">
                <div className="overview-number">2</div>
                <div className="overview-label">Bill Reminders</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .dashboard {
          padding: 2rem 0;
          min-height: calc(100vh - 4rem);
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 2rem;
          gap: 2rem;
        }

        .welcome-message h1 {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .welcome-message p {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .quick-stats {
          display: flex;
          gap: 1rem;
        }

        .stat-card {
          background-color: var(--surface);
          padding: 1rem 1.5rem;
          border-radius: var(--radius);
          border: 1px solid var(--border);
          text-align: center;
          min-width: 100px;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 1.5rem;
        }

        .dashboard-card {
          background-color: var(--surface);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .card-header h3 {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .tasks-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .task-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border: 1px solid var(--border-light);
          border-radius: var(--radius);
          transition: all 0.2s ease;
        }

        .task-item:hover {
          background-color: var(--border-light);
        }

        .task-item.completed {
          opacity: 0.7;
        }

        .task-checkbox {
          position: relative;
          cursor: pointer;
        }

        .task-checkbox input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .checkmark {
          position: absolute;
          top: 0;
          left: 0;
          height: 20px;
          width: 20px;
          background-color: var(--surface);
          border: 2px solid var(--border);
          border-radius: 4px;
          transition: all 0.2s ease;
        }

        .task-checkbox input:checked ~ .checkmark {
          background-color: var(--primary-color);
          border-color: var(--primary-color);
        }

        .checkmark:after {
          content: "";
          position: absolute;
          display: none;
          left: 6px;
          top: 2px;
          width: 6px;
          height: 10px;
          border: solid white;
          border-width: 0 2px 2px 0;
          transform: rotate(45deg);
        }

        .task-checkbox input:checked ~ .checkmark:after {
          display: block;
        }

        .task-content {
          flex: 1;
        }

        .task-title {
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .task-category {
          font-size: 0.875rem;
          color: var(--text-secondary);
          text-transform: capitalize;
        }

        .task-priority {
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: capitalize;
        }

        .task-priority.high {
          background-color: rgb(239 68 68 / 0.1);
          color: var(--error);
        }

        .task-priority.medium {
          background-color: rgb(245 158 11 / 0.1);
          color: var(--warning);
        }

        .task-priority.low {
          background-color: rgb(16 185 129 / 0.1);
          color: var(--success);
        }

        .empty-state {
          text-align: center;
          padding: 2rem;
          color: var(--text-secondary);
        }

        .quick-actions {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .quick-action {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1.5rem;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          text-decoration: none;
          color: var(--text-primary);
          transition: all 0.2s ease;
        }

        .quick-action:hover {
          border-color: var(--primary-color);
          background-color: rgb(99 102 241 / 0.05);
          transform: translateY(-2px);
        }

        .suggestions-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .suggestion-item {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          border: 1px solid var(--border-light);
          border-radius: var(--radius);
        }

        .suggestion-content {
          flex: 1;
        }

        .suggestion-title {
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .suggestion-description {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .suggestion-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .mood-selector {
          display: flex;
          justify-content: space-around;
          gap: 1rem;
        }

        .mood-button {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          background-color: var(--surface);
          cursor: pointer;
          transition: all 0.2s ease;
          color: var(--text-secondary);
        }

        .mood-button:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
          transform: translateY(-2px);
        }

        .mood-logged {
          text-align: center;
        }

        .mood-display {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .mood-icon.happy {
          color: var(--success);
        }

        .mood-icon.neutral {
          color: var(--warning);
        }

        .mood-icon.sad {
          color: var(--error);
        }

        .mood-trend {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          color: var(--text-muted);
          font-size: 0.875rem;
          cursor: pointer;
        }

        .mood-trend:hover {
          color: var(--primary-color);
        }

        .weekly-overview {
          display: flex;
          justify-content: space-around;
        }

        .overview-item {
          text-align: center;
        }

        .overview-number {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .overview-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .btn-sm {
          padding: 0.5rem 1rem;
          font-size: 0.8rem;
        }

        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            gap: 1rem;
          }
          
          .quick-stats {
            align-self: stretch;
          }
          
          .stat-card {
            flex: 1;
            min-width: auto;
          }
          
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
          
          .quick-actions {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;