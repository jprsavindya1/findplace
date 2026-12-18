import { useState, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  CalendarDays,
  LogOut,
  Heart,
  User,
  ChevronDown,
  Settings,
  Sparkles,
  Moon,
  Sun,
  MapPin,
  Compass,
  BedDouble,
  UtensilsCrossed,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import axios from "axios";
import { API_BASE_URL } from "../apiConfig";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (token) {
      axios
        .get(`${API_BASE_URL}/api/users/profile`, {
          headers: { Authorization: "Bearer " + token },
        })
        .then((res) => setUser(res.data))
        .catch((err) => console.error(err));
    }
  }, [token]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    const currentRole = localStorage.getItem("role");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setDropdownOpen(false);

    if (currentRole === "admin") {
      navigate("/admin/login");
    } else {
      navigate("/login");
    }
  };

  const isPlaceDetails = location.pathname.includes("/place/");
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isSmartPlanner = location.pathname === "/smart-planner";

  if (isSmartPlanner) return null;

  const navLinkClass = ({ isActive }) =>
    `spatial-pill-link ${isActive ? "active" : ""}`;

  return (
    <>
      <motion.header
        className={`spatial-navbar-shell ${scrolled ? "is-scrolled" : ""} ${
          isPlaceDetails ? "navbar-light" : ""
        }`}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="spatial-navbar-inner">
          {/* ================= LOGO ================= */}
          <Link to="/customer" className="spatial-brand">
            <span className="spatial-brand-mark" aria-hidden="true">
              <MapPin size={16} strokeWidth={2.5} />
            </span>
            <span className="spatial-brand-text">
              Find<span className="spatial-brand-accent">Place</span>
            </span>
          </Link>

          {/* ================= CENTER SEGMENTED PILL (DESKTOP / TABLET) ================= */}
          <div className="spatial-center-dock">
            {/* NOT LOGGED IN */}
            {!token && !isAdminRoute && (
              <>
                <NavLink to="/customer" end className={navLinkClass}>
                  <Compass size={15} />
                  <span>{t("explore")}</span>
                </NavLink>
                <NavLink to="/search" className={navLinkClass}>
                  <BedDouble size={15} />
                  <span>{t("stays")}</span>
                </NavLink>
                <NavLink to="/dine" className={navLinkClass}>
                  <UtensilsCrossed size={15} />
                  <span>{t("dining")}</span>
                </NavLink>
                <NavLink to="/smart-planner" className="spatial-pill-link ai-link">
                  <Sparkles size={15} />
                  <span>{t("smartPlanner")}</span>
                </NavLink>
              </>
            )}

            {/* CUSTOMER */}
            {token && role === "customer" && (
              <>
                <NavLink to="/customer" end className={navLinkClass}>
                  <Compass size={15} />
                  <span>{t("explore")}</span>
                </NavLink>
                <NavLink to="/search" className={navLinkClass}>
                  <BedDouble size={15} />
                  <span>{t("stays")}</span>
                </NavLink>
                <NavLink to="/dine" className={navLinkClass}>
                  <UtensilsCrossed size={15} />
                  <span>{t("dining")}</span>
                </NavLink>
                <NavLink to="/customer/bookings" className={navLinkClass}>
                  <CalendarDays size={15} />
                  <span>{t("bookings")}</span>
                </NavLink>
                <NavLink to="/customer/favorites" className={navLinkClass}>
                  <Heart size={15} />
                  <span>{t("saved")}</span>
                </NavLink>
                <NavLink to="/smart-planner" className="spatial-pill-link ai-link">
                  <Sparkles size={15} />
                  <span>{t("smartPlanner")}</span>
                </NavLink>
              </>
            )}

            {/* OWNER */}
            {token && role === "owner" && (
              <NavLink to="/owner" className={navLinkClass}>
                <LayoutDashboard size={15} />
                <span>{t("ownerDashboard")}</span>
              </NavLink>
            )}

            {/* ADMIN */}
            {token && role === "admin" && (
              <NavLink to="/admin" className={navLinkClass}>
                <LayoutDashboard size={15} />
                <span>{t("adminDashboard")}</span>
              </NavLink>
            )}
          </div>

          {/* ================= RIGHT ACTIONS ================= */}
          <div className="spatial-nav-actions">
            {/* TRILINGUAL SWITCHER: EN / සිං / தமி */}
            <div className="spatial-lang-switch" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={`spatial-lang-btn ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
                title="English"
              >
                EN
              </button>
              <button
                type="button"
                className={`spatial-lang-btn ${lang === "si" ? "active" : ""}`}
                onClick={() => setLang("si")}
                title="සිංහල"
              >
                සිං
              </button>
              <button
                type="button"
                className={`spatial-lang-btn ${lang === "ta" ? "active" : ""}`}
                onClick={() => setLang("ta")}
                title="தமிழ்"
              >
                தமி
              </button>
            </div>

            <button
              className="spatial-icon-btn"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            {!token && !isAdminRoute && (
              <>
                <NavLink to="/login" className="spatial-ghost-btn">
                  {t("login")}
                </NavLink>
                <NavLink to="/register" className="spatial-primary-btn">
                  {t("signup")}
                </NavLink>
              </>
            )}

            {token && (
              <div className="profile-dropdown-container">
                <button
                  className="profile-trigger"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <div className="avatar-mini">
                    {user?.profile_pic ? (
                      <img
                        src={`${API_BASE_URL}/uploads/profiles/${user.profile_pic}`}
                        alt="Profile"
                      />
                    ) : (
                      <User size={15} />
                    )}
                  </div>
                  <span className="profile-name-mini">
                    {user?.name?.split(" ")[0] || "Account"}
                  </span>
                  <ChevronDown
                    size={14}
                    className={dropdownOpen ? "rotate-up" : ""}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      className="dropdown-menu"
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.16 }}
                    >
                      <Link
                        to="/profile"
                        className="dropdown-item"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <Settings size={15} /> {t("profileSettings")}
                      </Link>
                      {role === "customer" && (
                        <>
                          <Link
                            to="/customer/bookings"
                            className="dropdown-item mobile-only-dropdown-item"
                            onClick={() => setDropdownOpen(false)}
                          >
                            <CalendarDays size={15} /> {t("myBookings")}
                          </Link>
                          <Link
                            to="/customer/favorites"
                            className="dropdown-item mobile-only-dropdown-item"
                            onClick={() => setDropdownOpen(false)}
                          >
                            <Heart size={15} /> {t("savedPlaces")}
                          </Link>
                        </>
                      )}
                      <button
                        className="dropdown-item logout-link"
                        onClick={handleLogout}
                      >
                        <LogOut size={15} /> {t("logout")}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </nav>
      </motion.header>

      {/* ================= NATIVE-FEEL MOBILE BOTTOM FLOATING DOCK (<= 768px) ================= */}
      {!isAdminRoute && (!token || role === "customer") && (
        <nav className="spatial-mobile-bottom-dock" aria-label="Mobile navigation">
          <NavLink to="/customer" end className="spatial-mob-tab">
            <Compass size={18} />
            <span>{t("explore")}</span>
          </NavLink>
          <NavLink to="/search" className="spatial-mob-tab">
            <BedDouble size={18} />
            <span>{t("stays")}</span>
          </NavLink>
          <NavLink to="/dine" className="spatial-mob-tab">
            <UtensilsCrossed size={18} />
            <span>{t("dining")}</span>
          </NavLink>
          <NavLink to="/smart-planner" className="spatial-mob-tab ai-mob">
            <Sparkles size={18} />
            <span>{t("aiPlan")}</span>
          </NavLink>
        </nav>
      )}
    </>
  );
}

export default Navbar;
