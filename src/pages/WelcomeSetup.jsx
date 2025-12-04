import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

const WelcomeSetup = ({ onUserSetup, onAddNotification }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interests: [],
    goals: [],
    workLifeBalance: false,
    notifications: {
      email: true,
      push: true,
      sms: false
    }
  });

  const interests = [
    { id: 'fitness', label: 'Fitness & Health', icon: '💪' },
    { id: 'technology', label: 'Technology', icon: '💻' },
    { id: 'travel', label: 'Travel', icon: '✈️' },
    { id: 'cooking', label: 'Cooking', icon: '🍳' },
    { id: 'reading', label: 'Reading', icon: '📚' },
    { id: 'music', label: 'Music', icon: '🎵' },
    { id: 'art', label: 'Art & Culture', icon: '🎨' },
    { id: 'finance', label: 'Finance', icon: '💰' }
  ];

  const goals = [
    { id: 'health', label: 'Better Health', icon: '🏃‍♂️' },
    { id: 'productivity', label: 'Increased Productivity', icon: '📈' },
    { id: 'learning', label: 'Continuous Learning', icon: '🎓' },
    { id: 'organization', label: 'Better Organization', icon: '📋' },
    { id: 'social', label: 'Social Connections', icon: '👥' },
    { id: 'creativity', label: 'Creative Expression', icon: '🎭' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleInterestToggle = (interestId) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleGoalToggle = (goalId) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goalId)
        ? prev.goals.filter(id => id !== goalId)
        : [...prev.goals, goalId]
    }));
  };

  const handleNotificationChange = (type, value) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [type]: value
      }
    }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      completeSetup();
    }
  };

  const completeSetup = () => {
    // API call to save preferences here
    const userData = {
      ...formData,
      id: Date.now(),
      avatar: '👤',
      setupCompleted: new Date().toISOString()
    };

    localStorage.setItem('user-preferences', JSON.stringify(userData));
    onUserSetup(userData);
    
    onAddNotification({
      type: 'success',
      title: 'Welcome to My Daily Assistant!',
      message: `Hi ${formData.name}! Your personal assistant is ready to help you organize your life.`
    });

    navigate('/dashboard');
  };

  const steps = [
    {
      title: 'Welcome to My Daily Assistant! 🤖',
      subtitle: "Let's get to know you better",
      content: (
        <div className="welcome-intro">
          <div className="welcome-animation">
            <Sparkles size={64} className="sparkle-icon" />
          </div>
          <p className="welcome-description">
            Your personal assistant is here to help you organize your life, 
            manage tasks, discover new experiences, and achieve your goals. 
            Let's set up your profile to provide personalized recommendations.
          </p>
        </div>
      )
    },
    {
      title: 'Tell us about yourself',
      subtitle: 'Basic information',
      content: (
        <div className="form-section">
          <div className="form-group">
            <label className="form-label">What's your name?</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
            />
          </div>
        </div>
      )
    },
    {
      title: 'What are your interests?',
      subtitle: 'Help us personalize your experience',
      content: (
        <div className="interests-grid">
          {interests.map((interest) => (
            <button
              key={interest.id}
              className={`interest-card ${
                formData.interests.includes(interest.id) ? 'selected' : ''
              }`}
              onClick={() => handleInterestToggle(interest.id)}
            >
              <span className="interest-icon">{interest.icon}</span>
              <span className="interest-label">{interest.label}</span>
              {formData.interests.includes(interest.id) && (
                <Check size={16} className="check-icon" />
              )}
            </button>
          ))}
        </div>
      )
    },
    {
      title: 'What are your goals?',
      subtitle: 'Choose what you want to achieve',
      content: (
        <div>
          <div className="goals-grid">
            {goals.map((goal) => (
              <button
                key={goal.id}
                className={`goal-card ${
                  formData.goals.includes(goal.id) ? 'selected' : ''
                }`}
                onClick={() => handleGoalToggle(goal.id)}
              >
                <span className="goal-icon">{goal.icon}</span>
                <span className="goal-label">{goal.label}</span>
                {formData.goals.includes(goal.id) && (
                  <Check size={16} className="check-icon" />
                )}
              </button>
            ))}
          </div>
          
          <div className="additional-preferences">
            <label className="toggle-preference">
              <input
                type="checkbox"
                checked={formData.workLifeBalance}
                onChange={(e) => handleInputChange('workLifeBalance', e.target.checked)}
              />
              <span className="toggle-slider"></span>
              <span>Focus on work-life balance</span>
            </label>
            
            <div className="notification-preferences">
              <h4>Notification Preferences</h4>
              <label className="toggle-preference">
                <input
                  type="checkbox"
                  checked={formData.notifications.email}
                  onChange={(e) => handleNotificationChange('email', e.target.checked)}
                />
                <span className="toggle-slider"></span>
                <span>Email notifications</span>
              </label>
              <label className="toggle-preference">
                <input
                  type="checkbox"
                  checked={formData.notifications.push}
                  onChange={(e) => handleNotificationChange('push', e.target.checked)}
                />
                <span className="toggle-slider"></span>
                <span>Push notifications</span>
              </label>
            </div>
          </div>
        </div>
      )
    }
  ];

  const currentStep = steps[step];

  return (
    <div className="welcome-setup">
      <div className="setup-container">
        <div className="setup-header">
          <div className="step-indicator">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`step-dot ${index <= step ? 'active' : ''}`}
              />
            ))}
          </div>
          <h1 className="setup-title">{currentStep.title}</h1>
          <p className="setup-subtitle">{currentStep.subtitle}</p>
        </div>

        <div className="setup-content">
          {currentStep.content}
        </div>

        <div className="setup-actions">
          {step > 0 && (
            <button
              className="btn btn-secondary"
              onClick={() => setStep(step - 1)}
            >
              Back
            </button>
          )}
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={
              (step === 1 && (!formData.name || !formData.email)) ||
              (step === 2 && formData.interests.length === 0) ||
              (step === 3 && formData.goals.length === 0)
            }
          >
            {step === 3 ? 'Complete Setup' : 'Continue'}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <style jsx>{`
        .welcome-setup {
          min-height: 100vh;
          background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .setup-container {
          background-color: var(--surface);
          border-radius: var(--radius-lg);
          padding: 3rem;
          max-width: 600px;
          width: 100%;
          box-shadow: var(--shadow-lg);
          animation: fadeIn 0.5s ease;
        }

        .setup-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .step-indicator {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }

        .step-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: var(--border);
          transition: all 0.3s ease;
        }

        .step-dot.active {
          background-color: var(--primary-color);
          transform: scale(1.2);
        }

        .setup-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .setup-subtitle {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .setup-content {
          margin-bottom: 2rem;
          min-height: 300px;
        }

        .welcome-intro {
          text-align: center;
        }

        .welcome-animation {
          margin-bottom: 2rem;
        }

        .sparkle-icon {
          color: var(--primary-color);
          animation: pulse 2s infinite;
        }

        .welcome-description {
          font-size: 1.1rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .interests-grid, .goals-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .interest-card, .goal-card {
          position: relative;
          padding: 1rem;
          border: 2px solid var(--border);
          border-radius: var(--radius);
          background-color: var(--surface);
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          text-align: center;
        }

        .interest-card:hover, .goal-card:hover {
          border-color: var(--primary-light);
          transform: translateY(-2px);
        }

        .interest-card.selected, .goal-card.selected {
          border-color: var(--primary-color);
          background-color: rgb(99 102 241 / 0.1);
        }

        .interest-icon, .goal-icon {
          font-size: 1.5rem;
        }

        .interest-label, .goal-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .check-icon {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          color: var(--primary-color);
        }

        .additional-preferences {
          padding-top: 2rem;
          border-top: 1px solid var(--border);
        }

        .toggle-preference {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
          cursor: pointer;
        }

        .toggle-preference input[type="checkbox"] {
          display: none;
        }

        .toggle-slider {
          width: 44px;
          height: 24px;
          background-color: var(--border);
          border-radius: 24px;
          position: relative;
          transition: all 0.3s ease;
        }

        .toggle-slider:before {
          content: '';
          position: absolute;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background-color: white;
          top: 3px;
          left: 3px;
          transition: all 0.3s ease;
        }

        .toggle-preference input:checked + .toggle-slider {
          background-color: var(--primary-color);
        }

        .toggle-preference input:checked + .toggle-slider:before {
          transform: translateX(20px);
        }

        .notification-preferences {
          margin-top: 1.5rem;
        }

        .notification-preferences h4 {
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .setup-actions {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
        }

        .setup-actions .btn {
          flex: 1;
          max-width: 200px;
        }

        @media (max-width: 768px) {
          .setup-container {
            padding: 2rem;
            margin: 1rem;
          }
          
          .interests-grid, .goals-grid {
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          }
          
          .setup-title {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default WelcomeSetup;