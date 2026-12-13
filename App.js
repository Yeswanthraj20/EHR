import React, { useState } from 'react';
import './App.css';
import TotpPage from './TotpPage';
import UserDetails from './UserDetails';


function App() {
  const [showHome, setShowHome] = useState(true);

  // for login
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showMobilePage, setShowMobilePage] = useState(false);
  const [mobile, setMobile] = useState('');
  const [showCreateAccount, setShowCreateAccount] = useState(false);

  // For new account creation
  const [newFullName, setNewFullName] = useState('');
  const [newAge, setNewAge] = useState('');
  const [newBloodGroup, setNewBloodGroup] = useState('');
  const [newDiagnosis, setNewDiagnosis] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhoneNumber, setNewPhoneNumber] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  // TOTP (Authenticator) states
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [totpSecret, setTotpSecret] = useState('');
  const [totpToken, setTotpToken] = useState('');
  const [mobileVerified, setMobileVerified] = useState(false);
  const [showTotpPage, setShowTotpPage] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [userData, setUserData] = useState(null);
  

  // To handle login form submission
  // const handleLogin = (e) => {
  //   e.preventDefault();
  //   setShowMobilePage(true);
  // };
  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const response = await fetch('http://localhost:5000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const result = await response.json();
    if (response.ok) {
      setIsAuthenticated(true);
      setShowHome(false);
      setShowMobilePage(true);
    } else {
      setIsAuthenticated(false);
      alert(result.message);
    }
  } catch (error) {
    setIsAuthenticated(false);
    alert('Error logging in');
  }
};
  
  //To handle mobile number submission for OTP generation 
  // const handleMobileSubmit = (e) => {
  //   e.preventDefault();
  //   alert(`Mobile Number: ${mobile}`);
  // };
  const handleMobileSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await fetch('http://localhost:5000/mobile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, mobile }),
    });
    const result = await response.json();
      alert(result.message);
      if (response.ok) {
        setMobileVerified(true);
      } else {
        setMobileVerified(false);
      }
  } catch (error) {
    alert('Error saving mobile number');
  }
};
  
  // To handle new account creation form submission
  // const handleCreateAccount = (e) => {
  //   e.preventDefault();
  //   alert(`Account created for ${newUsername}`);
  //   setShowCreateAccount(false);
  // };
  const handleCreateAccount = async (e) => {
  e.preventDefault();
  // Frontend validation: blood group must be at least 3 chars; age must be numeric 1-120
  if (typeof newBloodGroup !== 'string' || newBloodGroup.trim().length < 3) {
    alert('Blood group must be at least 3 characters');
    return;
  }
  const numericAge = Number(newAge);
  if (!Number.isFinite(numericAge) || numericAge <= 0 || numericAge > 120) {
    alert('Invalid age. Age must be a number between 1 and 120.');
    return;
  }

  const accountData = {
    fullName: newFullName,
    age: newAge,
    bloodGroup: newBloodGroup,
    diagnosis: newDiagnosis,  
    email: newEmail,
    phoneNumber: newPhoneNumber,
    username: newUsername,
    password: newPassword,
  };

  try {
    const response = await fetch('http://localhost:5000/register-and-store-blockchain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(accountData),
    });
    const result = await response.json();
    alert(result.message);
    setShowCreateAccount(false);
  } catch (error) {
    alert('Error creating account');
  }
};

// Request TOTP setup (get QR and secret)
const requestTotpSetup = async (usernameToSetup) => {
  try {
    const resp = await fetch('http://localhost:5000/setup-totp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: usernameToSetup })
    });
    const data = await resp.json();
    if (resp.ok) {
    setQrDataUrl(data.qr);
    setTotpSecret(data.secret);
    setShowTotpPage(true);
    } else {
      alert(data.message || 'Error setting up authenticator');
    }
  } catch (e) {
    alert('Network error');
  }
};

// Verify TOTP token
const verifyTotp = async () => {
  try {
    const resp = await fetch('http://localhost:5000/verify-totp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username, token: totpToken })
    });
    const data = await resp.json();
    if (resp.ok) {
      alert('TOTP verified');
      setShowTotpPage(false);
      setIsAuthenticated(true);
      try {
        const userResp = await fetch('http://localhost:5000/user-details', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username })
        });
        const userResult = await userResp.json();
        if (userResp.ok && userResult.user) {
          setUserData(userResult.user);
          setShowDashboard(true);
          setShowHome(false);
          setShowCreateAccount(false);
          setShowMobilePage(false);
        } else {
          alert(userResult.message || 'Failed to load dashboard user details');
        }
      } catch (userError) {
        alert('Error fetching user details for dashboard');
      }
    } else {
      alert(data.message || 'Invalid token');
    }
  } catch (e) {
    alert('Network error');
  }
};

  return (
    <div className="App">
      <header className="Header">
        <a
          href="#home"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            setShowHome(true);
            setShowCreateAccount(false);
            setShowMobilePage(false);
            setShowTotpPage(false);
            setShowDashboard(false);
          }}
        >
          BLOCKCHAIN<span> DEMO</span>
        </a>

        <nav className="navbar">
          <a
            href="#home"
            className={showHome ? 'trans' : ''}
            onClick={(e) => {
              e.preventDefault();
              setShowHome(true);
              setShowCreateAccount(false);
              setShowMobilePage(false);
              setShowTotpPage(false);
              setShowDashboard(false);
            }}
          >
            HOME
          </a>
          <div className="dropdown">
            <a href="#patient">PATIENT</a>
            <div className="dropdown-content">
              <a
                href="#sign-in"
                onClick={(e) => {
                  e.preventDefault();
                  setShowHome(false);
                  setShowCreateAccount(false);
                  setShowMobilePage(false);
                  setShowTotpPage(false);
                  setShowDashboard(false);
                }}
              >
                SIGN-IN
              </a>
              <a
                href="#create-account"
                onClick={(e) => {
                  e.preventDefault();
                  setShowHome(false);
                  setShowCreateAccount(true);
                  setShowMobilePage(false);
                  setShowTotpPage(false);
                  setShowDashboard(false);
                }}
              >
                CREATE ACCOUNT
              </a>
            </div>
          </div>
          <a href="#doctor">DOCTOR</a>
          {isAuthenticated && (
            <a
              href="#dashboard"
              onClick={(e) => {
                e.preventDefault();
                setShowDashboard(true);
                setShowHome(false);
              }}
            >
              DASHBOARD
            </a>
          )}
          {isAuthenticated && (
            <a
              href="#logout"
              onClick={(e) => {
                e.preventDefault();
                setIsAuthenticated(false);
                setShowHome(true);
                setShowCreateAccount(false);
                setShowTotpPage(false);
                setShowMobilePage(false);
                setMobileVerified(false);
                setTotpToken('');
                setMobile('');
                setShowDashboard(false);
                setUserData(null);
              }}
            >
              LOGOUT
            </a>
          )}
        </nav>
      </header>

      <div className="App-header">
        {showDashboard && isAuthenticated ? (
          <UserDetails
            userData={userData}
            onLogout={() => {
              setIsAuthenticated(false);
              setShowHome(true);
              setShowCreateAccount(false);
              setShowTotpPage(false);
              setShowMobilePage(false);
              setMobileVerified(false);
              setTotpToken('');
              setMobile('');
              setShowDashboard(false);
              setUserData(null);
            }}
          />
        ) : showHome ? (
          <>
            <h1 className='hometitle'>Welcome to EHR Blockchain System</h1>
            <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
              <span>Secure Electronic Health Records on the Blockchain</span>
            </p>
          </>
        ) : showCreateAccount ? (
          <>
            <h2>Create Account</h2>
            <form onSubmit={handleCreateAccount} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px', margin: '0 auto' }}>
              <input
                type="text"
                placeholder="Enter your Name"
                value={newFullName}
                onChange={e => setNewFullName(e.target.value)}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
              />
              <input
                type="number"
                placeholder="Enter your Age"
                value={newAge}
                min="1"
                max="120"
                onChange={e => {
                  // keep only digits and enforce range 1-120
                  const raw = e.target.value.replace(/[^0-9]/g, '');
                  if (raw === '') {
                    setNewAge('');
                    return;
                  }
                  let n = parseInt(raw, 10);
                  if (Number.isNaN(n)) {
                    setNewAge('');
                    return;
                  }
                  if (n > 120) n = 120;
                  if (n <= 0) n = 0;
                  setNewAge(String(n));
                }}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
              />
              <input
                type="text"
                placeholder="Enter your Blood Group "
                value={newBloodGroup}
                onChange={e => setNewBloodGroup(e.target.value)}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
              />
              <input
                type="text"
                placeholder="Enter your Diagnosis"
                value={newDiagnosis}
                onChange={e => setNewDiagnosis(e.target.value)}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
              />

              <input
                type="email"
                placeholder="Enter your Email"
                value={newEmail}
                onChange={e => setNewEmail(e.target.value)}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
              />
              <input
                type="tel"
                placeholder="Enter your Phone Number"
                value={newPhoneNumber}
                onChange={e => {
                  // Only allow up to 10 digits
                  const value = e.target.value.slice(0, 10);
                  setNewPhoneNumber(value);
                }}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
                />
              <input
                type="text"
                placeholder="Enter your Username"
                value={newUsername}
                onChange={e => setNewUsername(e.target.value)}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
              />
              <input
                type="password"
                placeholder="Enter your Password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
              />
              <button type="cabutton" style={{ padding: '0.5rem', fontSize: '1rem' }}>Create Account</button>
              <button
                type="bclogin"
                style={{ padding: '0.5rem', fontSize: '1rem' }}
                onClick={() => {
                  setShowCreateAccount(false);
                  setShowHome(false);
                }}
              >
                Back to Login
              </button>
            </form>
          </>
        ) : !showMobilePage ? (
          <>
            <h2 className='App-h2'>EHR User Login</h2>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px', margin: '0 auto' }}>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
              />
              <button type="submit" className="primary-btn">Login</button>
              <button
                type="button"
                style={{ padding: '0.5rem', fontSize: '1rem' }}
                onClick={() => {
                  setShowCreateAccount(true);
                  setShowHome(false);
                }}
              >
                Create Account
              </button>
            </form>
          </>
        ) : (
          <>
            <h2>Enter Mobile Number</h2>
            <form onSubmit={handleMobileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px', margin: '0 auto' }}>
              <input
                type="tel"
                placeholder="Mobile Number"
                value={mobile}
                onChange={e => {
                  // Only allow up to 10 digits
                  const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                  setMobile(value);
                }}
                required
                style={{ padding: '0.5rem', fontSize: '1rem' }}
              />
              {/* <button type="submit" className="primary-btn">Get OTP</button> */}
            </form>
            {/* Link to TOTP page (only after mobile verification) */}
            <div style={{ width: '300px', margin: '1rem auto', textAlign: 'center' }}>
              {mobileVerified ? (
                <button type="button" className="primary-btn" style={{ width: 'auto', padding: '0.5rem 1rem' }} onClick={() => requestTotpSetup(username)}>Go to Authenticator Setup</button>
              ) : (
                <p style={{ color: '#ffdbdb' }}>Mobile number not verified yet. Please verify your mobile first.</p>
              )}
            </div>
          </>
        )}
        {showTotpPage && (
          <TotpPage
            qrDataUrl={qrDataUrl}
            totpSecret={totpSecret}
            totpToken={totpToken}
            setTotpToken={setTotpToken}
            verifyTotp={verifyTotp}
            onBack={() => setShowTotpPage(false)}
          />
        )}
      </div>
    </div>
  );
}
export default App;






