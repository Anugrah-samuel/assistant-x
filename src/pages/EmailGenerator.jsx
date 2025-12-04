import React, { useState } from 'react';
import { Mail, Eye, Send, Copy } from 'lucide-react';
import { mockEmailTemplates } from '../data/mockData';

const EmailGenerator = ({ user, onAddNotification }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [emailData, setEmailData] = useState({
    to: '',
    subject: '',
    body: '',
    tone: 'friendly'
  });
  const [showPreview, setShowPreview] = useState(false);

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setEmailData({
      ...emailData,
      subject: template.template.split('\n')[0].replace('Subject: ', ''),
      body: template.template,
      tone: template.tone
    });
  };

  const generateEmail = () => {
    let generatedBody = selectedTemplate.template;
    // Simple template replacement
    generatedBody = generatedBody.replace('[Your name]', user.name);
    generatedBody = generatedBody.replace('[Name]', emailData.to);
    
    setEmailData({
      ...emailData,
      body: generatedBody
    });
    setShowPreview(true);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(emailData.body);
    onAddNotification({
      type: 'success',
      title: 'Copied!',
      message: 'Email content copied to clipboard.'
    });
  };

  return (
    <div className="email-generator">
      <div className="container">
        <div className="page-header">
          <h1><Mail size={24} />Email Generator</h1>
          <p>Create professional emails with AI assistance</p>
        </div>

        <div className="generator-grid">
          <div className="templates-section">
            <h3>Choose a Template</h3>
            <div className="templates-list">
              {mockEmailTemplates.map(template => (
                <div 
                  key={template.id}
                  className={`template-card ${selectedTemplate?.id === template.id ? 'selected' : ''}`}
                  onClick={() => handleTemplateSelect(template)}
                >
                  <h4>{template.name}</h4>
                  <p>{template.category}</p>
                  <span className="tone">{template.tone}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="compose-section">
            <h3>Compose Email</h3>
            <div className="form-group">
              <label>To:</label>
              <input
                type="email"
                placeholder="recipient@email.com"
                value={emailData.to}
                onChange={e => setEmailData({...emailData, to: e.target.value})}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label>Subject:</label>
              <input
                type="text"
                placeholder="Email subject"
                value={emailData.subject}
                onChange={e => setEmailData({...emailData, subject: e.target.value})}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Tone:</label>
              <select
                value={emailData.tone}
                onChange={e => setEmailData({...emailData, tone: e.target.value})}
                className="form-input"
              >
                <option value="friendly">Friendly</option>
                <option value="formal">Formal</option>
                <option value="casual">Casual</option>
              </select>
            </div>

            <div className="form-actions">
              <button 
                className="btn btn-primary"
                onClick={generateEmail}
                disabled={!selectedTemplate}
              >
                Generate Email
              </button>
            </div>
          </div>
        </div>

        {showPreview && (
          <div className="preview-section">
            <div className="preview-header">
              <h3><Eye size={20} />Preview</h3>
              <div className="preview-actions">
                <button className="btn btn-ghost" onClick={copyToClipboard}>
                  <Copy size={16} />Copy
                </button>
                <button className="btn btn-primary">
                  <Send size={16} />Send
                </button>
              </div>
            </div>
            
            <div className="email-preview">
              <div className="email-header">
                <div><strong>To:</strong> {emailData.to}</div>
                <div><strong>Subject:</strong> {emailData.subject}</div>
              </div>
              <div className="email-body">
                <pre>{emailData.body}</pre>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .email-generator { padding: 2rem 0; }
        .page-header { margin-bottom: 2rem; }
        .page-header h1 { display: flex; align-items: center; gap: 0.5rem; font-size: 2rem; margin-bottom: 0.5rem; }
        .page-header p { color: var(--text-secondary); }
        .generator-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem; }
        .templates-section, .compose-section { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.5rem; }
        .templates-section h3, .compose-section h3 { margin-bottom: 1rem; }
        .templates-list { display: flex; flex-direction: column; gap: 1rem; }
        .template-card { border: 1px solid var(--border-light); border-radius: var(--radius); padding: 1rem; cursor: pointer; transition: all 0.2s; }
        .template-card:hover { border-color: var(--primary-color); }
        .template-card.selected { border-color: var(--primary-color); background: rgb(99 102 241 / 0.05); }
        .template-card h4 { margin-bottom: 0.25rem; }
        .template-card p { color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 0.5rem; }
        .tone { background: var(--border-light); padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 500; }
        .form-actions { margin-top: 1.5rem; }
        .preview-section { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.5rem; }
        .preview-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
        .preview-header h3 { display: flex; align-items: center; gap: 0.5rem; }
        .preview-actions { display: flex; gap: 1rem; }
        .email-preview { border: 1px solid var(--border-light); border-radius: var(--radius); }
        .email-header { background: var(--border-light); padding: 1rem; border-bottom: 1px solid var(--border); }
        .email-header div { margin-bottom: 0.5rem; }
        .email-body { padding: 1rem; }
        .email-body pre { white-space: pre-wrap; font-family: inherit; margin: 0; }
        @media (max-width: 768px) {
          .generator-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default EmailGenerator;