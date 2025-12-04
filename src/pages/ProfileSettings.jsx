import React, { useState } from 'react';
import { User, Settings, Bell, Moon, Sun, Save } from 'lucide-react';
import { mockUserProfile } from '../data/mockData';

const ProfileSettings = ({ user, onUserUpdate, theme, onToggleTheme, onAddNotification }) => {
  const [profile, setProfile] = useState(user || mockUserProfile);
  const [activeTab, setActiveTab] = useState('profile');

  const handleProfileUpdate = (field, value) => {
    const updatedProfile = {
      ...profile,
      [field]: value
    };
    setProfile(updatedProfile);
  };

  const handlePreferencesUpdate = (field, value) => {
    const updatedProfile = {
      ...profile,
      preferences: {
        ...profile.preferences,
        [field]: value
      }
    };
    setProfile(updatedProfile);
  };

  const handleNotificationUpdate = (field, value) => {
    const updatedProfile = {
      ...profile,
      preferences: {
        ...profile.preferences,
        notifications: {
          ...profile.preferences.notifications,
          [field]: value
        }
      }
    };
    setProfile(updatedProfile);
  };

  const handleSave = () => {
    localStorage.setItem('user-preferences', JSON.stringify(profile));
    onUserUpdate(profile);
    onAddNotification({
      type: 'success',
      title: 'Settings saved!',
      message: 'Your profile and preferences have been updated.'
    });
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell }
  ];

  return (
    <div className="profile-settings">
      <div className="container">
        <div className="page-header">
          <h1><User size={24} />Profile & Settings</h1>
          <button className="btn btn-primary" onClick={handleSave}>
            <Save size={16} />Save Changes
          </button>
        </div>

        <div className="settings-layout">
          <div className="settings-nav">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="settings-content">
            {activeTab === 'profile' && (
              <div className="settings-section">
                <h3>Personal Information</h3>
                
                <div className="profile-avatar">
                  <div className="avatar">{profile.avatar}</div>
                  <button className="btn btn-ghost">Change Avatar</button>
                </div>

                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={e => handleProfileUpdate('name', e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={e => handleProfileUpdate('email', e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="stats-overview">
                  <h4>Your Stats</h4>
                  <div className="stats-grid">
                    <div className="stat-item">
                      <div className="stat-number">{profile.stats?.tasksCompleted || 0}</div>
                      <div className="stat-label">Tasks Completed</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number">{profile.stats?.suggestionsFollowed || 0}</div>
                      <div className="stat-label">Suggestions Followed</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-number">{profile.stats?.emailsGenerated || 0}</div>
                      <div className="stat-label">Emails Generated</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="settings-section">
                <h3>App Preferences</h3>

                <div className="preference-group">
                  <label className="preference-label">
                    <div className="preference-info">
                      <span>Theme</span>
                      <p>Choose your preferred app appearance</p>
                    </div>
                    <button className="theme-toggle" onClick={onToggleTheme}>
                      {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                      {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                    </button>
                  </label>
                </div>

                <div className="preference-group">
                  <label className="preference-label">
                    <div className="preference-info">
                      <span>Work-Life Balance Focus</span>
                      <p>Prioritize suggestions that promote healthy work-life balance</p>
                    </div>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={profile.preferences?.workLifeBalance || false}
                        onChange={e => handlePreferencesUpdate('workLifeBalance', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </label>
                </div>

                <div className="interests-section">
                  <h4>Your Interests</h4>
                  <div className="interests-grid">
                    {['fitness', 'technology', 'travel', 'cooking', 'reading', 'music', 'art', 'finance'].map(interest => (
                      <label key={interest} className="interest-checkbox">
                        <input
                          type="checkbox"
                          checked={profile.preferences?.interests?.includes(interest) || false}
                          onChange={e => {
                            const currentInterests = profile.preferences?.interests || [];
                            const newInterests = e.target.checked
                              ? [...currentInterests, interest]
                              : currentInterests.filter(i => i !== interest);
                            handlePreferencesUpdate('interests', newInterests);
                          }}
                        />
                        <span className="checkmark"></span>
                        <span className="interest-label">{interest.charAt(0).toUpperCase() + interest.slice(1)}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="settings-section">
                <h3>Notification Settings</h3>

                <div className="notification-group">
                  <label className="preference-label">
                    <div className="preference-info">
                      <span>Email Notifications</span>
                      <p>Receive important updates via email</p>
                    </div>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={profile.preferences?.notifications?.email || false}
                        onChange={e => handleNotificationUpdate('email', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </label>
                </div>

                <div className="notification-group">
                  <label className="preference-label">
                    <div className="preference-info">
                      <span>Push Notifications</span>
                      <p>Get real-time notifications in your browser</p>
                    </div>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={profile.preferences?.notifications?.push || false}
                        onChange={e => handleNotificationUpdate('push', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </label>
                </div>

                <div className="notification-group">
                  <label className="preference-label">
                    <div className="preference-info">
                      <span>SMS Notifications</span>
                      <p>Receive critical alerts via text message</p>
                    </div>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={profile.preferences?.notifications?.sms || false}
                        onChange={e => handleNotificationUpdate('sms', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .profile-settings { padding: 2rem 0; }
        .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .page-header h1 { display: flex; align-items: center; gap: 0.5rem; font-size: 2rem; }
        .settings-layout { display: grid; grid-template-columns: 250px 1fr; gap: 2rem; }
        .settings-nav { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1rem; height: fit-content; }
        .nav-tab { width: 100%; display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; border: none; background: none; text-align: left; border-radius: var(--radius); cursor: pointer; transition: all 0.2s; color: var(--text-secondary); }
        .nav-tab:hover { background: var(--border-light); color: var(--text-primary); }
        .nav-tab.active { background: var(--primary-color); color: white; }
        .settings-content { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 2rem; }
        .settings-section h3 { margin-bottom: 2rem; }
        .profile-avatar { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
        .avatar { width: 80px; height: 80px; border-radius: 50%; background: var(--primary-color); display: flex; align-items: center; justify-content: center; font-size: 2rem; color: white; }
        .form-group { margin-bottom: 1.5rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 500; }
        .stats-overview { margin-top: 2rem; }
        .stats-overview h4 { margin-bottom: 1rem; }
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
        .stat-item { text-align: center; padding: 1rem; background: var(--border-light); border-radius: var(--radius); }
        .stat-number { font-size: 1.5rem; font-weight: 700; color: var(--primary-color); }
        .stat-label { font-size: 0.875rem; color: var(--text-secondary); }
        .preference-group, .notification-group { margin-bottom: 2rem; }
        .preference-label { display: flex; justify-content: space-between; align-items: center; gap: 2rem; }
        .preference-info span { font-weight: 500; }
        .preference-info p { font-size: 0.875rem; color: var(--text-secondary); margin-top: 0.25rem; }
        .theme-toggle { display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1rem; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); cursor: pointer; }
        .interests-section { margin-top: 2rem; }
        .interests-section h4 { margin-bottom: 1rem; }
        .interests-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
        .interest-checkbox { display: flex; align-items: center; gap: 0.75rem; cursor: pointer; }
        .interest-checkbox input { opacity: 0; width: 0; height: 0; }
        .interest-checkbox .checkmark { width: 18px; height: 18px; background: var(--surface); border: 2px solid var(--border); border-radius: 4px; position: relative; }
        .interest-checkbox input:checked ~ .checkmark { background: var(--primary-color); border-color: var(--primary-color); }
        .interest-checkbox .checkmark:after { content: ""; position: absolute; display: none; left: 5px; top: 1px; width: 5px; height: 9px; border: solid white; border-width: 0 2px 2px 0; transform: rotate(45deg); }
        .interest-checkbox input:checked ~ .checkmark:after { display: block; }
        .interest-label { font-size: 0.875rem; }
        @media (max-width: 768px) {
          .settings-layout { grid-template-columns: 1fr; }
          .settings-nav { display: flex; overflow-x: auto; }
          .nav-tab { white-space: nowrap; }
          .stats-grid { grid-template-columns: 1fr; }
          .interests-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default ProfileSettings;