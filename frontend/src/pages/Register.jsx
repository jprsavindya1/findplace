import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  Eye,
  EyeOff,
  Search,
  Home,
  ShieldCheck,
  Utensils,
  User,
  Mail,
  Phone,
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

function Register() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [role, setRole] = useState("customer");
  const [businessType, setBusinessType] = useState("accommodation");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Phone Formatter: +94 XX XXX XXXX
  const handlePhoneChange = (e) => {
    let val = e.target.value;

    if (!val.startsWith("+94 ")) {
      val = "+94 " + val.replace(/^\+94\s*/, "");
    }

    const prefix = "+94 ";
    let digits = val.substring(prefix.length).replace(/\D/g, "");
    if (digits.length > 9) digits = digits.slice(0, 9);

    let formattedDigits = "";
    for (let i = 0; i < digits.length; i++) {
      if (i === 2 || i === 5) formattedDigits += " ";
      formattedDigits += digits[i];
    }

    setPhone(prefix + formattedDigits);
  };

  const handleGoogleRegister = useGoogleLogin({
    onSuccess: async (credentialResponse) => {
      setError("");
      setIsLoading(true);
      try {
        const res = await axios.post(`${API_BASE_URL}/api/auth/google`, {
          token: credentialResponse.access_token,
        });

        const { token, role: gRole } = res.data;
        localStorage.setItem("token", token);
        localStorage.setItem("role", gRole);

        if (gRole === "customer") navigate("/customer");
        else if (gRole === "owner") navigate("/owner");
      } catch (err) {
        console.error("Google Register Error:", err);
        setError("Google Registration Failed.");
      } finally {
        setIsLoading(false);
      }
    },
    onError: () => {
      setError("Google Registration Failed.");
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!role) {
      setError("Please select a role to continue.");
      return;
    }

    if (phone.length < 15) {
      setError("Please enter a valid phone number (+94 XX XXX XXXX).");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);
    try {
      await axios.post(
        `${API_BASE_URL}/api/auth/register`,
        {
          name,
          email,
          password,
          role,
          business_type: role === "owner" ? businessType : null,
          phone,
        },
        { headers: { "Content-Type": "application/json" } }
      );

      navigate("/login", {
        state: { msg: "Registration successful! Please login." },
      });
    } catch (err) {
      console.error("REGISTER ERROR:", err);
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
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
              <span>{t("regEyebrow")}</span>
            </span>
          </div>

          <div className="ceylon-login-visual-bottom">
            <h1 className="ceylon-login-headline">
              {t("regHeadlinePre")} <em className="ceylon-login-serif">{t("regHeadlineItalic")}</em>
            </h1>
            <p className="ceylon-login-lead">
              {t("regLead")}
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

        {/* RIGHT PANEL — CLEAN REGISTER CARD */}
        <motion.div
          className="ceylon-login-card-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="ceylon-auth-card">
            <div className="ceylon-auth-header">
              <span className="ceylon-auth-kicker">CREATE ACCOUNT</span>
              <h2>
                {t("getStartedPre")} <em className="ceylon-auth-serif">{t("getStartedItalic")}</em>
              </h2>
              <p>{t("regSub")}</p>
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

            {role === "owner" && (
              <div className="ceylon-biz-wrap">
                <p className="ceylon-biz-label">Business Type</p>
                <div className="ceylon-biz-grid">
                  <button
                    type="button"
                    className={`ceylon-biz-card ${
                      businessType === "accommodation" ? "selected" : ""
                    }`}
                    onClick={() => setBusinessType("accommodation")}
                  >
                    <Home size={17} />
                    <span>Accommodations</span>
                    <small>Hotels, Villas, Resorts</small>
                  </button>
                  <button
                    type="button"
                    className={`ceylon-biz-card ${
                      businessType === "dining" ? "selected" : ""
                    }`}
                    onClick={() => setBusinessType("dining")}
                  >
                    <Utensils size={17} />
                    <span>Dining</span>
                    <small>Restaurants, Cafes</small>
                  </button>
                </div>
              </div>
            )}

            <form className="ceylon-auth-form" onSubmit={handleSubmit}>
              <div className="ceylon-field">
                <label htmlFor="reg-name">Full Name</label>
                <div className="ceylon-input-box">
                  <User className="ceylon-input-icon" size={17} />
                  <input
                    id="reg-name"
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="ceylon-field">
                <label htmlFor="reg-email">Email Address</label>
                <div className="ceylon-input-box">
                  <Mail className="ceylon-input-icon" size={17} />
                  <input
                    id="reg-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="ceylon-field">
                <label htmlFor="reg-phone">Phone Number</label>
                <div className="ceylon-input-box">
                  <Phone className="ceylon-input-icon" size={17} />
                  <input
                    id="reg-phone"
                    type="text"
                    placeholder="+94 77 123 4567"
                    value={phone}
                    onChange={handlePhoneChange}
                    onFocus={() => {
                      if (!phone) setPhone("+94 ");
                    }}
                    required
                  />
                </div>
              </div>

              <div className="ceylon-field">
                <label htmlFor="reg-password">Password</label>
                <div className="ceylon-input-box">
                  <Lock className="ceylon-input-icon" size={17} />
                  <input
                    id="reg-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 6 characters"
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
                    ? "Creating account..."
                    : `Create ${role === "customer" ? "Customer" : "Owner"} Account`}
                </span>
                <ArrowRight size={16} />
              </button>

              <div className="ceylon-divider">
                <span>or continue with</span>
              </div>

              <button
                type="button"
                className="ceylon-google-btn"
                onClick={() => handleGoogleRegister()}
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
                <span>Continue with Google</span>
              </button>
            </form>

            <div className="ceylon-auth-footer">
              <p>
                {t("alreadyAccount")} <Link to="/login">{t("signInLink")}</Link>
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

export default Register;
