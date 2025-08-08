
import React, { useState } from 'react';
import './App.css';

function App() {
  const [subdomain, setSubdomain] = useState('');
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubdomain(input.trim());
  };

  const getVncUrl = (worker) =>
    `https://${subdomain}.ngrok-free.app/worker/${worker}`;

  if (!subdomain) {
    return (
      <div className="vnc-prompt">
        <form onSubmit={handleSubmit}>
          <label htmlFor="ngrok-subdomain">
            Enter the URL thing
          </label>
          <input
            id="ngrok-subdomain"
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            required
            autoFocus
            autoComplete="off"
          />
          <button type="submit">Lets Go!!</button>
        </form>
      </div>
    );
  }

  return (
    <div className="vnc-grid">
      <div className="vnc-cell">
        <iframe
          src={getVncUrl(0)}
          title="VNC 0"
          frameBorder="0"
          className="vnc-iframe"
          allowFullScreen
        ></iframe>
      </div>
      <div className="vnc-cell">
        <iframe
          src={getVncUrl(1)}
          title="VNC 1"
          frameBorder="0"
          className="vnc-iframe"
          allowFullScreen
        ></iframe>
      </div>
      <div className="vnc-cell">
        <iframe
          src={getVncUrl(2)}
          title="VNC 2"
          frameBorder="0"
          className="vnc-iframe"
          allowFullScreen
        ></iframe>
      </div>
      <div className="vnc-cell">
        <iframe
          src={getVncUrl(3)}
          title="VNC 3"
          frameBorder="0"
          className="vnc-iframe"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default App;
