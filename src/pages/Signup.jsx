import React, { useState } from 'react';
import './Signup.css';
import { supabase } from '../client';

export default function Signup() {
  const [showLogin, setShowLogin] = useState(true);

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup state
  const [username, setUsername] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPassword,
    });

    if (error) {
      alert('Login failed: ' + error.message);
    } else {
      alert('Login successful!');
      // optionally redirect user or set session state
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (signupPassword !== confirmPassword) {
      alert("Passwords don't match");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: signupEmail,
      password: signupPassword,
      options: {
        data: { username }, // optional metadata
      },
    });

    if (error) {
      alert('Signup failed: ' + error.message);
    } else {
      alert('Signup successful! Check your email for confirmation.');
      setShowLogin(true); // switch to login after signup
    }
  };

  return (
    <div className="signup-page">
      <header>
        <h1 className="header-title">IceBreaker</h1>
        <h3 className="header-subtitle">Break the ice. Start the conversation.</h3>
      </header>

      <div className="auth-container">
        <div className="auth-btns">
          <button className={`login-btn ${showLogin ? 'active' : ''}`} onClick={() => setShowLogin(true)}>Login</button>
          <button className={`signup-btn ${!showLogin ? 'active' : ''}`} onClick={() => setShowLogin(false)}>Signup</button>
        </div>

        <div className="form-container">
          {showLogin ? (
            <form className="login-box" onSubmit={handleLogin}>
              <input
                className="email ele"
                type="email"
                placeholder="Email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
              <input
                className="password ele"
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
              <button className="clk-btn" type="submit">Login</button>
            </form>
          ) : (
            <form className="signup-box" onSubmit={handleSignup}>
              <input
                className="name ele"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                className="email ele"
                type="email"
                placeholder="youremail@email.com"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required
              />
              <input
                className="password ele"
                type="password"
                placeholder="Password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                required
              />
              <input
                className="confirm-password ele"
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <button className="clk-btn" type="submit">Signup</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
