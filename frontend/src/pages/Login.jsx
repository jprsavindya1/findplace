import { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axios from "axios";
import {
  Eye,
  EyeOff,
  Search,
  Home,
  ShieldCheck,
  Mail,
  Lock,
  Sparkles,
  LayoutGrid,
  ArrowRight,
} from "lucide-react";
import { useGoogleLogin } from "@react-oauth/google";
import { motion } from "framer-motion";
import { API_BASE_URL } from "../apiConfig";
import { useLanguage } from "../context/LanguageContext";
import "./Login.css";

const CeylonLotusIcon = ({ size = 15, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 3.5C13.9 6.6 14.8 9.8 14.8 12.6C14.8 15.1 13.6 17.2 12 18.5C10.4 17.2 9.2 15.1 9.2 12.6C9.2 9.8 10.1 6.6 12 3.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M12 18.5C9.2 17.8 6.4 15.8 5.2 12.7C4.7 11.2 4.6 9.6 4.9 8.2C7 9.4 8.6 11.4 9.5 13.9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 18.5C14.8 17.8 17.6 15.8 18.8 12.7C19.3 11.2 19.4 9.6 19.1 8.2C17 9.4 15.4 11.4 14.5 13.9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4.5 19.5C7.2 18.7 16.8 18.7 19.5 19.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const [role, setRole] = useState("customer");
  const from = location.state?.from || (role === "customer" ? "/customer" : "/owner");
  const msg = location.state?.msg || "";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(msg || "");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (msg) setError(msg);
  }, [msg]);

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (credentialResponse) => {
      setError("");
      try {
        const res = await axios.post(`${API_BASE_URL}/api/auth/google`, {
          token: credentialResponse.access_token,
        });

        const { token, role: gRole, name: gName, businessType: gBiz } = res.data;
        localStorage.setItem("token", token);
        localStorage.setItem("role", gRole);
        localStorage.setItem("userName", gName);
        if (gBiz) localStorage.setItem("businessType", gBiz);

        if (gRole === "customer" || gRole === "owner") navigate(from, { replace: true });
        else navigate("/");
      } catch (err) {
        console.error("Google Auth error:", err);
        setError("Google login failed.");
      }
    },
    onError: () => {
      setError("Google Login Failed.");
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!role) {
      setError("Please select a role to continue.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post(
        `${API_BASE_URL}/api/auth/login`,
        { email, password, role },
        { headers: { "Content-Type": "application/json" } }
      );

      const { token, role: userRole, name: userName, businessType: userBiz } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", userRole);
      localStorage.setItem("userName", userName);
      if (userBiz) localStorage.setItem("businessType", userBiz);

      if (userRole === "customer" || userRole === "owner") navigate(from, { replace: true });
      else navigate("/");
    } catch (err) {
      console.error("LOGIN ERROR:", err);
      setError(
        err.response?.data?.message || "Login failed. Check your credentials."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="ceylon-login-page">
      <div className="ceylon-login-ambient" aria-hidden="true" />

      <div className="ceylon-login-shell">
        {/* LEFT PANEL — CEYLON EDITORIAL VISUAL */}
        <motion.div
          className="ceylon-login-visual"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="/explore/login_ceylon_sanctuary.jpg"
            alt="Luxury Sri Lankan Villa & Oceanfront Dining"
            className="ceylon-login-visual-img"
          />
          <div className="ceylon-login-visual-scrim" />
          <div className="ceylon-login-visual-frame" aria-hidden="true" />

          <div className="ceylon-login-visual-top">
            <span className="ceylon-login-eyebrow">
              <CeylonLotusIcon size={14} />
              <span>{t("loginEyebrow")}</span>
            </span>
          </div>

          <div className="ceylon-login-visual-bottom">
            <h1 className="ceylon-login-headline">
              {t("loginHeadlinePre")} <em className="ceylon-login-serif">{t("loginHeadlineItalic")}</em>
            </h1>
            <p className="ceylon-login-lead">
              {t("loginLead")}
            </p>

            <div className="ceylon-login-highlights">
              <div className="ceylon-login-highlight">
                <Eye size={14} />
                <span>360° Virtual Tours</span>
              </div>
              <div className="ceylon-login-highlight">
                <LayoutGrid size={14} />
                <span>2D Table Floor Plans</span>
              </div>
              <div className="ceylon-login-highlight">
                <Sparkles size={14} />
                <span>AI Smart Planner</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT PANEL — CLEAN AUTH CARD */}
        <motion.div
          className="ceylon-login-card-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="ceylon-auth-card">
            <div className="ceylon-auth-header">
              <span className="ceylon-auth-kicker">FINDPLACE ACCOUNT</span>
              <h2>
                {t("welcomePre")} <em className="ceylon-auth-serif">{t("welcomeItalic")}</em>
              </h2>
              <p>{t("loginSub")}</p>
            </div>

            <div className="ceylon-role-switch" role="tablist" aria-label="Account role">
              <button
                type="button"
                role="tab"
                aria-selected={role === "customer"}
                className={role === "customer" ? "active" : ""}
                onClick={() => {
                  setError("");
                  setRole("customer");
                }}
              >
                <Search size={15} />
                <span>{t("customer")}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={role === "owner"}
                className={role === "owner" ? "active" : ""}
                onClick={() => {
                  setError("");
                  setRole("owner");
                }}
              >
                <Home size={15} />
                <span>{t("owner")}</span>
              </button>
            </div>

            <form className="ceylon-auth-form" onSubmit={handleSubmit}>
              <div className="ceylon-field">
                <label htmlFor="login-email">{t("emailLabel")}</label>
                <div className="ceylon-input-box">
                  <Mail className="ceylon-input-icon" size={17} />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="ceylon-field">
                <div className="ceylon-field-row">
                  <label htmlFor="login-password">{t("passwordLabel")}</label>
                  <Link to="/forgot-password" className="ceylon-forgot-link">
                    {t("forgotPassword")}
                  </Link>
                </div>
                <div className="ceylon-input-box">
                  <Lock className="ceylon-input-icon" size={17} />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="ceylon-toggle-pw"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {error && <div className="ceylon-error-box">{error}</div>}

              <button
                type="submit"
                className="ceylon-submit-btn"
                disabled={isLoading}
              >
                <span>
                  {isLoading
                    ? "Signing in..."
                    : role === "customer"
                    ? t("signInCustomer")
                    : t("signInOwner")}
                </span>
                <ArrowRight size={16} />
              </button>

              <div className="ceylon-divider">
                <span>{t("orContinue")}</span>
              </div>

              <button
                type="button"
                className="ceylon-google-btn"
                onClick={() => handleGoogleLogin()}
              >
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                </svg>
                <span>{t("googleContinue")}</span>
              </button>
            </form>

            <div className="ceylon-auth-footer">
              <p>
                {t("newToFindplace")} <Link to="/register">{t("createAccount")}</Link>
              </p>
              <div className="ceylon-secure-note">
                <ShieldCheck size={14} />
                <span>Protected by encrypted authentication</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Login;
