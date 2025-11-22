import React, { useState } from 'react';
import { componentDocs } from './ComponentDocs';
import { downloadComponent, copyToClipboard } from '../utils/downloadComponent';
import { useSubscription } from '../contexts/SubscriptionContext';
import PaywallModal from './PaywallModal';
import './ComponentShowcase.css';

function ComponentShowcase({ componentId }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [notification, setNotification] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const { hasAccess } = useSubscription();
  const doc = componentDocs[componentId];

  if (!doc) {
    return <div className="showcase-error">Component documentation not found.</div>;
  }

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDownload = async () => {
    if (!hasAccess(componentId)) {
      setShowPaywall(true);
      return;
    }

    const result = await downloadComponent(componentId, doc);
    showNotification(result.message, result.success ? 'success' : 'error');
  };

  const handleCopyCode = async () => {
    const result = await copyToClipboard(doc.usage);
    showNotification(result.message, result.success ? 'success' : 'error');
  };

  const handleClosePaywall = () => {
    setShowPaywall(false);
  };

  return (
    <div className="component-showcase">
      {notification && (
        <div className={`showcase-notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="showcase-header">
        <div className="showcase-title-section">
          <h1 className="showcase-title">{doc.name}</h1>
          <span className="showcase-badge">{doc.category}</span>
          <span className="showcase-version">v{doc.version}</span>
        </div>
        <p className="showcase-description">{doc.description}</p>
        
        <div className="showcase-actions">
          <button className="btn-download" onClick={handleDownload}>
            <span className="btn-icon">📥</span>
            Download Component
          </button>
          <button className="btn-copy" onClick={handleCopyCode}>
            <span className="btn-icon">📋</span>
            Copy Code
          </button>
        </div>
      </div>

      <div className="showcase-tabs">
        <button
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab ${activeTab === 'usage' ? 'active' : ''}`}
          onClick={() => setActiveTab('usage')}
        >
          Usage
        </button>
        <button
          className={`tab ${activeTab === 'props' ? 'active' : ''}`}
          onClick={() => setActiveTab('props')}
        >
          Props & API
        </button>
        <button
          className={`tab ${activeTab === 'customize' ? 'active' : ''}`}
          onClick={() => setActiveTab('customize')}
        >
          Customize
        </button>
        <button
          className={`tab ${activeTab === 'files' ? 'active' : ''}`}
          onClick={() => setActiveTab('files')}
        >
          Files
        </button>
      </div>

      <div className="showcase-content">
        {activeTab === 'overview' && (
          <div className="tab-content">
            <h2>✨ Features</h2>
            <ul className="features-list">
              {doc.features.map((feature, idx) => (
                <li key={idx} className="feature-item">
                  <span className="feature-icon">✦</span>
                  {feature}
                </li>
              ))}
            </ul>

            <h2>📦 Installation</h2>
            <div className="code-block">
              <pre><code>{doc.installation}</code></pre>
              <button
                className="code-copy-btn"
                onClick={() => copyToClipboard(doc.installation)}
              >
                Copy
              </button>
            </div>

            <h2>📋 Dependencies</h2>
            <div className="dependencies-grid">
              {doc.dependencies.map((dep, idx) => (
                <div key={idx} className="dependency-badge">
                  {dep}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'usage' && (
          <div className="tab-content">
            <h2>🚀 Basic Usage</h2>
            <p className="usage-intro">
              Here's how to integrate the {doc.name} component into your React application:
            </p>
            <div className="code-block">
              <pre><code>{doc.usage}</code></pre>
              <button
                className="code-copy-btn"
                onClick={() => copyToClipboard(doc.usage)}
              >
                Copy
              </button>
            </div>

            <div className="usage-tips">
              <h3>💡 Quick Tips</h3>
              <ul>
                <li>Make sure all dependencies are installed</li>
                <li>Import the component CSS/SCSS files</li>
                <li>Check the Props & API tab for customization options</li>
                <li>See the Customize tab for styling examples</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'props' && (
          <div className="tab-content">
            <h2>⚙️ Component API</h2>
            {doc.props && doc.props.length > 0 ? (
              <div className="props-table">
                <table>
                  <thead>
                    <tr>
                      <th>Prop</th>
                      <th>Type</th>
                      <th>Required</th>
                      <th>Default</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doc.props.map((prop, idx) => (
                      <tr key={idx}>
                        <td className="prop-name">{prop.name}</td>
                        <td className="prop-type">{prop.type}</td>
                        <td className="prop-required">
                          {prop.required ? (
                            <span className="badge-required">✓ Required</span>
                          ) : (
                            <span className="badge-optional">Optional</span>
                          )}
                        </td>
                        <td className="prop-default">{prop.default || '-'}</td>
                        <td className="prop-description">{prop.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="no-props">
                <p>This component doesn't require any props.</p>
                <p>It works out of the box! Simply import and use it.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'customize' && (
          <div className="tab-content">
            <h2>🎨 Customization Guide</h2>
            <p className="customize-intro">
              Tailor the component to match your design system:
            </p>
            <div className="code-block">
              <pre><code>{doc.customization}</code></pre>
              <button
                className="code-copy-btn"
                onClick={() => copyToClipboard(doc.customization)}
              >
                Copy
              </button>
            </div>

            <div className="customize-tips">
              <h3>🎭 Styling Tips</h3>
              <ul>
                <li>Use CSS variables for consistent theming</li>
                <li>Override styles with higher specificity</li>
                <li>Modify animation durations and easing functions</li>
                <li>Adjust colors to match your brand</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'files' && (
          <div className="tab-content">
            <h2>📁 Component Files</h2>
            <div className="files-list">
              {doc.files.map((file, idx) => (
                <div key={idx} className="file-card">
                  <div className="file-header">
                    <span className="file-icon">📄</span>
                    <h3 className="file-name">{file.name}</h3>
                  </div>
                  <p className="file-description">{file.description}</p>
                  <code className="file-path">{file.path}</code>
                </div>
              ))}
            </div>

            <div className="download-info">
              <h3>📥 What's Included in Download?</h3>
              <ul>
                <li>✓ All component source files</li>
                <li>✓ Complete documentation (README.md)</li>
                <li>✓ Package.json with dependencies</li>
                <li>✓ Usage example file</li>
                <li>✓ Installation script</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="showcase-footer">
        <div className="footer-info">
          <span className="footer-license">📄 {doc.license} License</span>
          <span className="footer-version">Version {doc.version}</span>
        </div>
        <button className="btn-download-footer" onClick={handleDownload}>
          Download {doc.name}
        </button>
      </div>

      {showPaywall && (
        <PaywallModal
          isOpen={showPaywall}
          componentName={doc.name}
          onClose={handleClosePaywall}
        />
      )}
    </div>
  );
}

export default ComponentShowcase;
