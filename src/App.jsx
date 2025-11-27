import { useAuth0 } from '@auth0/auth0-react'
import './App.css'

function App() {
  const { 
    isLoading, 
    isAuthenticated, 
    user, 
    loginWithRedirect, 
    logout,
    getIdTokenClaims
  } = useAuth0()

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="gradient-bg"></div>
      
      <header className="header">
        <h1 className="logo">KMSI<span>Test</span></h1>
        <div className="header-actions">
          {isAuthenticated ? (
            <button 
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
              className="btn btn-outline"
            >
              Sign Out
            </button>
          ) : (
            <button onClick={() => loginWithRedirect()} className="btn btn-primary">
              Sign In
            </button>
          )}
        </div>
      </header>

      <main className="main">
        {isAuthenticated ? (
          <AuthenticatedView user={user} getIdTokenClaims={getIdTokenClaims} />
        ) : (
          <UnauthenticatedView onLogin={loginWithRedirect} />
        )}
      </main>

      <footer className="footer">
        <p>Testing "Keep Me Signed In" on <strong>sessions.jp.auth0.com</strong></p>
      </footer>
    </div>
  )
}

function UnauthenticatedView({ onLogin }) {
  return (
    <div className="hero">
      <div className="hero-content">
        <span className="hero-badge">Auth0 KMSI Test</span>
        <h2 className="hero-title">
          Test Your<br />
          <span className="accent">Keep Me Signed In</span><br />
          Configuration
        </h2>
        <p className="hero-description">
          Sign in to test the "Stay signed in on this device?" checkbox. 
          Check the box for a persistent 7-day session, or leave unchecked 
          for an ephemeral session that ends when you close the browser.
        </p>
        <button onClick={onLogin} className="btn btn-hero">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
            <polyline points="10 17 15 12 10 7"/>
            <line x1="15" y1="12" x2="3" y2="12"/>
          </svg>
          Sign In to Test
        </button>
      </div>
      
      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🍪</div>
          <h3>Persistent Session</h3>
          <p>Check the box to stay signed in for 7 days, even after closing the browser.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⏱️</div>
          <h3>Ephemeral Session</h3>
          <p>Leave unchecked to end the session when you close the browser.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔐</div>
          <h3>Secure by Default</h3>
          <p>Uses Auth0 Actions to control session cookie mode securely.</p>
        </div>
      </div>
    </div>
  )
}

function AuthenticatedView({ user, getIdTokenClaims }) {
  const handleViewClaims = async () => {
    const claims = await getIdTokenClaims()
    console.log('ID Token Claims:', claims)
    alert('Check the browser console for ID token claims!')
  }

  return (
    <div className="authenticated">
      <div className="welcome-card">
        <div className="welcome-header">
          <div className="avatar">
            {user.picture ? (
              <img src={user.picture} alt={user.name} />
            ) : (
              <span>{user.name?.charAt(0) || user.email?.charAt(0) || '?'}</span>
            )}
          </div>
          <div className="welcome-text">
            <span className="welcome-label">Welcome back</span>
            <h2 className="welcome-name">{user.name || user.email}</h2>
          </div>
          <div className="status-badge success">
            <span className="status-dot"></span>
            Authenticated
          </div>
        </div>
        
        <div className="session-info">
          <h3>Session Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">{user.email || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">User ID</span>
              <span className="info-value mono">{user.sub}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email Verified</span>
              <span className={`info-value ${user.email_verified ? 'success' : 'warning'}`}>
                {user.email_verified ? '✓ Verified' : '⚠ Not Verified'}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Last Updated</span>
              <span className="info-value">
                {user.updated_at ? new Date(user.updated_at).toLocaleString() : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <div className="actions">
          <button onClick={handleViewClaims} className="btn btn-secondary">
            View ID Token Claims
          </button>
        </div>
      </div>

      <div className="test-instructions">
        <h3>🧪 Testing KMSI</h3>
        <ol>
          <li>
            <strong>Close your browser completely</strong> (not just this tab)
          </li>
          <li>
            <strong>Reopen and return to this page</strong>
          </li>
          <li>
            <strong>Check the result:</strong>
            <ul>
              <li>If you checked "Stay signed in" → You should still be logged in</li>
              <li>If you didn't check it → You should be logged out</li>
            </ul>
          </li>
        </ol>
      </div>
    </div>
  )
}

export default App
