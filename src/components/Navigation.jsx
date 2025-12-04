import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  CheckSquare, 
  Lightbulb, 
  CreditCard, 
  Mail, 
  MapPin, 
  User 
} from 'lucide-react';

const Navigation = () => {
  const navItems = [
    { to: '/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/tasks', icon: CheckSquare, label: 'Tasks' },
    { to: '/suggestions', icon: Lightbulb, label: 'Suggestions' },
    { to: '/subscriptions', icon: CreditCard, label: 'Subscriptions' },
    { to: '/email', icon: Mail, label: 'Email' },
    { to: '/activities', icon: MapPin, label: 'Activities' },
    { to: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <span className="nav-logo">◼</span>
          <span className="nav-title">My Daily Assistant</span>
        </div>
        
        <div className="nav-links">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => 
                `nav-link ${isActive ? 'nav-link-active' : ''}`
              }
            >
              <Icon size={18} />
              <span className="nav-link-text">{label}</span>
            </NavLink>
          ))}
        </div>
      </div>

      <style jsx>{`
        .navigation {
          background-color: var(--surface);
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: var(--shadow);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 4rem;
        }

        .nav-brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .nav-logo {
          font-size: 1.5rem;
        }

        .nav-title {
          font-size: 1.25rem;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          color: var(--text-secondary);
          text-decoration: none;
          border-radius: var(--radius);
          transition: all 0.2s ease;
          font-size: 0.875rem;
          font-weight: 500;
          border: 2px solid transparent;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background-color: var(--border-light);
          border-color: var(--border);
        }

        .nav-link-active {
          color: var(--background) !important;
          background-color: var(--primary-color) !important;
          border: 2px solid var(--primary-color) !important;
        }

        .nav-link-text {
          display: block;
        }

        @media (max-width: 768px) {
          .nav-container {
            padding: 0 0.5rem;
          }
          
          .nav-title {
            display: none;
          }
          
          .nav-links {
            gap: 0.25rem;
          }
          
          .nav-link {
            padding: 0.5rem;
          }
          
          .nav-link-text {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navigation;