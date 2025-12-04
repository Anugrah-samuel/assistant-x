import React from 'react';
import { X, Bell, AlertTriangle, CheckCircle, Info } from 'lucide-react';

const Notifications = ({ notifications, onMarkAsRead, onDismiss }) => {
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return CheckCircle;
      case 'warning':
        return AlertTriangle;
      case 'error':
        return AlertTriangle;
      default:
        return Bell;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success':
        return 'var(--success)';
      case 'warning':
        return 'var(--warning)';
      case 'error':
        return 'var(--error)';
      default:
        return 'var(--primary-color)';
    }
  };

  if (notifications.length === 0) return null;

  return (
    <div className="notifications-container">
      {notifications.slice(0, 3).map((notification) => {
        const Icon = getNotificationIcon(notification.type);
        const iconColor = getNotificationColor(notification.type);
        
        return (
          <div
            key={notification.id}
            className={`notification ${notification.read ? 'notification-read' : ''}`}
            onClick={() => onMarkAsRead(notification.id)}
          >
            <div className="notification-icon" style={{ color: iconColor }}>
              <Icon size={20} />
            </div>
            
            <div className="notification-content">
              <div className="notification-title">{notification.title}</div>
              <div className="notification-message">{notification.message}</div>
              <div className="notification-time">
                {notification.timestamp.toLocaleTimeString()}
              </div>
            </div>
            
            <button
              className="notification-dismiss"
              onClick={(e) => {
                e.stopPropagation();
                onDismiss(notification.id);
              }}
            >
              <X size={16} />
            </button>
          </div>
        );
      })}

      <style jsx>{`
        .notifications-container {
          position: fixed;
          top: 1rem;
          right: 1rem;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          max-width: 400px;
        }

        .notification {
          background-color: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 1rem;
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          box-shadow: var(--shadow-lg);
          cursor: pointer;
          transition: all 0.3s ease;
          animation: slideIn 0.3s ease;
        }

        .notification:hover {
          transform: translateX(-4px);
          box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 10px 10px -5px rgb(0 0 0 / 0.04);
        }

        .notification-read {
          opacity: 0.7;
          background-color: var(--border-light);
        }

        .notification-icon {
          flex-shrink: 0;
          margin-top: 0.125rem;
        }

        .notification-content {
          flex: 1;
          min-width: 0;
        }

        .notification-title {
          font-weight: 600;
          font-size: 0.875rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .notification-message {
          color: var(--text-secondary);
          font-size: 0.8rem;
          line-height: 1.4;
          margin-bottom: 0.5rem;
        }

        .notification-time {
          color: var(--text-muted);
          font-size: 0.75rem;
        }

        .notification-dismiss {
          flex-shrink: 0;
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.25rem;
          border-radius: 4px;
          transition: all 0.2s ease;
        }

        .notification-dismiss:hover {
          color: var(--text-primary);
          background-color: var(--border-light);
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (max-width: 768px) {
          .notifications-container {
            top: 0.5rem;
            right: 0.5rem;
            left: 0.5rem;
            max-width: none;
          }
          
          .notification {
            padding: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Notifications;