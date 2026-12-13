import React from 'react';  
import './TotpPage.css';            
    

export default function TotpPage({ qrDataUrl, totpSecret, totpToken, setTotpToken, verifyTotp, onBack }) {
  return (
    <div className="totp-page">
      <h2>Authenticator Setup</h2>
      {qrDataUrl && <img src={qrDataUrl} alt="TOTP QR" className="totp-qr" />}
      {/* <p className="totp-secret">Secret: {totpSecret}</p> */}
      <input
        className='digitbox'
        type="text"
        placeholder="Enter 6-digit code"
        value={totpToken}
        onChange={e => setTotpToken(e.target.value)}
        // style={{ padding: '0.5rem', fontSize: '1rem', width: '300px', boxSizing: 'border-box' }}
      />
      <div className="totp-buttons">
        <button type="verifybutton" onClick={verifyTotp}>Verify Code</button>
        <button type="button" onClick={onBack}>Back</button>
      </div>
    </div>
  );
}
