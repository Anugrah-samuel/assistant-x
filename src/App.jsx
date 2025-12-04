import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import WelcomeSetup from './pages/WelcomeSetup';
import Dashboard from './pages/Dashboard';
import TaskPlanner from './pages/TaskPlanner';
import SuggestionsFeed from './pages/SuggestionsFeed';
import SubscriptionManager from './pages/SubscriptionManager';
import EmailGenerator from './pages/EmailGenerator';
import ActivitySuggestions from './pages/ActivitySuggestions';
import ProfileSettings from './pages/ProfileSettings';
import Notifications from './components/Notifications';
import Navigation from './components/Navigation';

function App() {
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Check if user has completed setup
    const userData = localStorage.getItem('user-preferences');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Load theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Mock notifications on app load
    const mockNotifications = [
      {
        id: 1,
        type: 'reminder',
        title: 'You have 3 tasks due today!',
        message: 'Check your task planner to stay on track.',
        timestamp: new Date(),
        read: false
      },
      {
        id: 2,
        type: 'subscription',
        title: 'Gym membership due tomorrow',
        message: 'Your monthly gym subscription is due for renewal.',
        timestamp: new Date(Date.now() - 60000),
        read: false
      }
    ];
    setNotifications(mockNotifications);
  }, []);

  const addNotification = (notification) => {
    setNotifications(prev => [
      {
        ...notification,
        id: Date.now(),
        timestamp: new Date(),
        read: false
      },
      ...prev
    ]);
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const dismissNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <Router>
      <div className="App">
        <Notifications
          notifications={notifications}
          onMarkAsRead={markNotificationAsRead}
          onDismiss={dismissNotification}
        />
        
        {user && <Navigation />}
        
        <Routes>
          <Route 
            path="/welcome" 
            element={
              user ? <Navigate to="/dashboard" /> : 
              <WelcomeSetup 
                onUserSetup={setUser} 
                onAddNotification={addNotification}
              />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              user ? 
              <Dashboard 
                user={user} 
                onAddNotification={addNotification}
              /> : 
              <Navigate to="/welcome" />
            } 
          />
          <Route 
            path="/tasks" 
            element={
              user ? 
              <TaskPlanner 
                user={user} 
                onAddNotification={addNotification}
              /> : 
              <Navigate to="/welcome" />
            } 
          />
          <Route 
            path="/suggestions" 
            element={
              user ? 
              <SuggestionsFeed 
                user={user} 
                onAddNotification={addNotification}
              /> : 
              <Navigate to="/welcome" />
            } 
          />
          <Route 
            path="/subscriptions" 
            element={
              user ? 
              <SubscriptionManager 
                user={user} 
                onAddNotification={addNotification}
              /> : 
              <Navigate to="/welcome" />
            } 
          />
          <Route 
            path="/email" 
            element={
              user ? 
              <EmailGenerator 
                user={user} 
                onAddNotification={addNotification}
              /> : 
              <Navigate to="/welcome" />
            } 
          />
          <Route 
            path="/activities" 
            element={
              user ? 
              <ActivitySuggestions 
                user={user} 
                onAddNotification={addNotification}
              /> : 
              <Navigate to="/welcome" />
            } 
          />
          <Route 
            path="/profile" 
            element={
              user ? 
              <ProfileSettings 
                user={user} 
                onUserUpdate={setUser}
                theme={theme}
                onToggleTheme={toggleTheme}
                onAddNotification={addNotification}
              /> : 
              <Navigate to="/welcome" />
            } 
          />
          <Route 
            path="/" 
            element={<Navigate to={user ? "/dashboard" : "/welcome"} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;