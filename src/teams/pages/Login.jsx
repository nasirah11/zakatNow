import React, { useState } from "react";
import "../Styles/Login.css";

function Login({ onLoginSuccess, onGoToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setMessage("⚠️ Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      setMessage("❌ Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    setMessage("");

    setTimeout(() => {
      const isAdmin = email.trim().toLowerCase() === "admin@gmail.com" && password === "123456";
      const role = isAdmin ? "admin" : "user";

      setMessage("✅ Login successful!");
      setTimeout(() => {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userRole", role);
        onLoginSuccess(role);
      }, 800);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setMessage("");
  };

  return (
  <div className="dashboard-page">
  <nav className="dashboard-topbar">
    <div className="dashboard-topbar-inner">
      <div className="dashboard-brand">
        <span className="brand-logo"></span>
        <span className="brand-text">ZAKAT NOW SYSTEM</span>
      </div>

          <div className="dashboard-menu">
            <button className="menu-link active">Login</button>
            <button className="menu-link" onClick={onGoToRegister}>Register</button>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-stat-card" style={{ maxWidth: "420px", margin: "0 auto", padding: "40px" }}>
          <h1 className="title">🕌 ZakatNow</h1>
          <p className="subtitle">Welcome back! Please sign in to your account</p>

          {message && (
            <div className={`message ${message.includes("✅") ? "success" : message.includes("⚠️") ? "warning" : "error"}`}>
              {message}
            </div>
          )}

          <form className="login-form" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
            <div>
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className="btn-gold"
              disabled={isLoading}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>

            <button
              type="button"
              className="btn-outline"
              onClick={resetForm}
              disabled={isLoading}
            >
              Clear Form
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
