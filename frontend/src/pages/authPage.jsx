import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "../api/auth.js";
import "../css/authpage.css";

export function AuthPage() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
        navigate("/homepage");
      } else {
        await register(
          formData.name,
          formData.email,
          formData.password
        );
        alert("Registration successful! Please log in.");
        setFormData({ name: "", email: "", password: "" });
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setError("");
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Brand Header */}
        <div className="brand-header">
          <span className="logo" role="img" aria-label="logo">🧩</span>
          <h1 className="brand-title">Cipher</h1>
        </div>

        <h2 className="auth-subtitle">
          {isLogin ? "Welcome back! Please enter your details." : "Create your account to get started."}
        </h2>

        {/* Form */}
        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <input
                className="auth-input"
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="input-group">
            <input
              className="auth-input"
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              className="auth-input"
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button className="btn-submit" type="submit" disabled={loading}>
            {loading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

        {/* Toggle Footer */}
        <div className="auth-footer">
          <span className="footer-text">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </span>
          <button className="btn-toggle" type="button" onClick={toggleAuthMode}>
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;