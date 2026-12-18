import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  BedDouble,
  UtensilsCrossed,
  Compass,
  MapPin,
  Star,
  Eye,
  LayoutGrid,
  ChevronRight,
  ShieldCheck,
  Award,
} from "lucide-react";
import { API_BASE_URL } from "../apiConfig";
import { useLanguage } from "../context/LanguageContext";
import "./CustomerDashboard.css";
import Footer from "../components/Footer";

// Minimalist architectural Sri Lankan Lotus emblem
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
      d="M3.5 16.2C5.9 18.6 8.8 19.8 12 19.8C15.2 19.8 18.1 18.6 20.5 16.2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

// Minimalist architectural Kandyan Heritage corner filigree
const CeylonHeritageFiligree = () => (
  <svg
    className="slp-heritage-filigree"
    viewBox="0 0 420 260"
    fill="none"
    aria-hidden="true"
  >
    {/* Subtle concentric temple arch arcs */}
    <path
      d="M410 10 C 310 10, 230 90, 230 190"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeDasharray="4 6"
    />
    <path
      d="M410 38 C 325 38, 258 105, 258 190"
      stroke="currentColor"
      strokeWidth="1.1"
    />
    {/* Delicate Liya-Wela inspired botanical scroll */}
    <path
      d="M392 56 C 362 58, 344 82, 356 106 C 366 124, 392 118, 388 98 C 385 84, 368 84, 368 96"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    <path
      d="M352 72 C 326 84, 310 112, 316 144 C 320 166, 300 186, 282 184"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    {/* Small floating lotus petals along the arc */}
    <path
      d="M304 54 C 310 42, 318 42, 324 54 C 318 60, 310 60, 304 54 Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <circle cx="314" cy="54" r="1.8" fill="currentColor" />
    <circle cx="268" cy="116" r="2.2" fill="currentColor" opacity="0.7" />
    <circle cx="238" cy="176" r="1.6" fill="currentColor" opacity="0.6" />
  </svg>
);

// Vibrant, colorful Sri Lankan Luxury Stays & Authentic Dining photography for Hero 3D Deck
const HERO_DECK_CARDS = [
  {
    id: "ceylon-infinity-resort",
    title: "Ceylon Horizon Infinity Resort",
    location: "Galle · Southern Coast",
    badge: "360° VR Stay",
    rating: "4.9",
    tag: "Luxury Stay",
    moodClass: "mood-coastal",
    image: "/categories/resort.png",
    position: "center 55%",
    target: "/search?category=Resort",
  },
  {
    id: "heritage-ceylon-dining",
    title: "Heritage Ceylon Banana-Leaf Feast",
    location: "Kandy · Cultural Capital",
    badge: "2D Table Map",
    rating: "4.9",
    tag: "Ceylon Dining",
    moodClass: "mood-culinary",
    image: "/explore/sri_lankan.png",
    position: "center 58%",
    target: "/dine?cuisine=Sri%20Lankan",
  },
  {
    id: "twilight-cliff-villa",
    title: "Sunset Cliffside Pool Villa",
    location: "Mirissa · Oceanfront",
    badge: "360° VR Stay",
    rating: "4.9",
    tag: "Private Villa",
    moodClass: "mood-highlands",
    image: "/categories/villa.png",
    position: "center 52%",
    target: "/search?category=Villa",
  },
];

const HERO_TRUST_METRICS = [
  { icon: ShieldCheck, value: "Hand-Verified", label: "Curated Quality" },
  { icon: Eye, value: "360° VR", label: "Walk Inside First" },
  { icon: LayoutGrid, value: "2D Floor Plan", label: "Pick Your Table" },
  { icon: Sparkles, value: "Ceylon AI", label: "10s Trip Plans" },
];

const QUICK_MOODS = [
  { label: "360° VR Villas", target: "/search?category=Villa" },
  { label: "Galle Fort Heritage", target: "/search?district=Galle" },
  { label: "Misty Ella Hills", target: "/search?keywords=Ella" },
  { label: "Sunset Dining", target: "/dine?diningOption=Romantic" },
  { label: "Ceylon Seafood", target: "/dine?cuisine=Seafood" },
];

// Four Worlds of Sri Lanka — cultural & geographic wonder bar
const ISLAND_WORLDS = [
  {
    title: "Golden Coastlines",
    places: "Galle · Mirissa · Unawatuna",
    image: "/destinations/unawatuna.png",
    target: "/search?keywords=Beach",
  },
  {
    title: "Misty Tea Highlands",
    places: "Ella · Nuwara Eliya · Kandy",
    image: "/destinations/nuwara_eliya.png",
    target: "/search?keywords=Nuwara",
  },
  {
    title: "Ancient Heritage",
    places: "Sigiriya · Cultural Triangle",
    image: "/destinations/sigiriya.png",
    target: "/search?keywords=Sigiriya",
  },
  {
    title: "Ceylon Culinary Art",
    places: "Heritage Spices · Fresh Catch",
    image: "/explore/beach_bar.png",
    target: "/dine",
  },
];

const STAY_CATEGORIES = [
  { name: "Hotels", subtitle: "Boutique & Luxury", icon: "/categories/hotel.png", pos: "center center", filter: "Hotel", type: "stay" },
  { name: "Resorts", subtitle: "Ocean & Spa", icon: "/categories/resort.png", pos: "center 60%", filter: "Resort", type: "stay" },
  { name: "Villas", subtitle: "Private Pools", icon: "/categories/villa.png", pos: "center 55%", filter: "Villa", type: "stay" },
  { name: "Cabanas", subtitle: "Nature Escapes", icon: "/categories/cabana.png", pos: "center 45%", filter: "Cabana", type: "stay" },
  { name: "Boarding", subtitle: "Cozy & Smart", icon: "/categories/boarding_house.png", pos: "center center", filter: "Boarding House", type: "stay" },
];

const DINING_CATEGORIES = [
  { name: "Sri Lankan", subtitle: "Authentic Spices", icon: "/explore/sri_lankan.png", pos: "center center", filter: "Sri Lankan", type: "dine" },
  { name: "Seafood", subtitle: "Ocean-to-Table", icon: "/explore/seafood.png", pos: "center center", filter: "Seafood", type: "dine" },
  { name: "Italian", subtitle: "Artisan Kitchen", icon: "/explore/italian.png", pos: "center center", filter: "Italian", type: "dine" },
  { name: "Japanese", subtitle: "Sushi & Grill", icon: "/explore/japanese.png", pos: "center center", filter: "Japanese", type: "dine" },
  { name: "Chinese", subtitle: "Wok & Dim Sum", icon: "/explore/chinese.png", pos: "center center", filter: "Chinese", type: "dine" },
  { name: "Indian", subtitle: "Royal Classics", icon: "/explore/indian.png", pos: "center center", filter: "Indian", type: "dine" },
  { name: "Fast Food", subtitle: "Quick Bites", icon: "/explore/fast_food.png", pos: "center center", filter: "Fast Food", type: "dine" },
];

const TRENDING_DESTINATIONS = [
  {
    name: "Galle",
    subtitle: "Dutch Fort & Sunset Ramparts",
    tag: "UNESCO Heritage",
    district: "Galle",
    image: "/destinations/galle.png",
    pos: "center 45%",
    areaClass: "bento-hero",
  },
  {
    name: "Matara",
    subtitle: "Secret Coves & Island Bridges",
    tag: "Coastal Gem",
    district: "Matara",
    image: "/destinations/matara.png",
    pos: "center center",
    areaClass: "bento-top-mid",
  },
  {
    name: "Kandy",
    subtitle: "Sacred Temple & Royal Lake",
    tag: "Hill Capital",
    district: "Kandy",
    image: "/destinations/kandy.png",
    pos: "center 45%",
    areaClass: "bento-top-right",
  },
  {
    name: "Mirissa",
    subtitle: "Palm Bays & Whale Horizons",
    tag: "Oceanfront",
    district: "Matara",
    image: "/destinations/mirissa.png",
    pos: "center 55%",
    areaClass: "bento-bottom-mid",
  },
  {
    name: "Negombo",
    subtitle: "Golden Catamaran Lagoons",
    tag: "Lagoon Resort",
    district: "Gampaha",
    image: "/destinations/negombo.png",
    pos: "center 55%",
    areaClass: "bento-bottom-right",
  },
];

const FALLBACK_PLACE_IMAGES = [
  "/destinations/bentota.png",
  "/destinations/unawatuna.png",
  "/destinations/sigiriya.png",
  "/destinations/nuwara_eliya.png",
];

const KNOWN_DISTRICTS = [
  "colombo",
  "galle",
  "matara",
  "kandy",
  "gampaha",
  "negombo",
  "kalutara",
  "nuwara eliya",
  "badulla",
  "hambantota",
  "trincomalee",
  "jaffna",
  "anuradhapura",
  "polonnaruwa",
  "matale",
  "ratnapura",
];

function CustomerDashboard() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const token = localStorage.getItem("token");

  const [userName, setUserName] = useState(localStorage.getItem("userName") || "Guest");
  const [activeTrip, setActiveTrip] = useState(null);
  const [places, setPlaces] = useState([]);
  const [recommended, setRecommended] = useState([]);

  // Hero Interactive States
  const [searchMode, setSearchMode] = useState("stays");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDeckIdx, setActiveDeckIdx] = useState(0);
  const [isDeckPaused, setIsDeckPaused] = useState(false);

  // Unified Experience Filter State
  const [experienceTab, setExperienceTab] = useState("all");
  const [isMobileViewport, setIsMobileViewport] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 560 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth <= 560);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isDeckPaused) return;
    const timer = setInterval(() => {
      setActiveDeckIdx((prev) => (prev + 1) % HERO_DECK_CARDS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isDeckPaused]);

  useEffect(() => {
    const fetchInitialPlaces = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/places/trending?limit=4`);
        if (!res.ok) return;
        const data = await res.json();
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.trending)
          ? data.trending
          : [];
        setPlaces(list);
      } catch (error) {
        // Silent fallback if backend is offline
      }
    };
    fetchInitialPlaces();

    const authToken = localStorage.getItem("token");
    if (!authToken) return;

    fetch(`${API_BASE_URL}/api/places/recommendations`, {
      headers: { Authorization: "Bearer " + authToken },
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const recList = Array.isArray(data)
          ? data
          : Array.isArray(data?.recommendations)
          ? data.recommendations
          : [];
        setRecommended(recList);
      })
      .catch(() => {});

    fetch(`${API_BASE_URL}/api/users/profile`, {
      headers: { Authorization: "Bearer " + authToken },
    })
      .then((res) => (res.ok ? res.json() : {}))
      .then((data) => {
        if (data.name) {
          setUserName(data.name);
          localStorage.setItem("userName", data.name);
        }
        if (data.id) {
          localStorage.setItem("userId", data.id);
        }
      })
      .catch(() => {});

    fetch(`${API_BASE_URL}/api/itinerary/latest`, {
      headers: { Authorization: "Bearer " + authToken },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.success) {
          const trip = data.data;
          if (trip.baseDate && trip.dailyPlans) {
            const baseDate = new Date(trip.baseDate);
            const endDate = new Date(baseDate);
            endDate.setDate(baseDate.getDate() + trip.dailyPlans.length);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (today <= endDate) setActiveTrip(trip);
          } else {
            setActiveTrip(trip);
          }
        }
      })
      .catch(() => {});

    const handleStorageChange = (e) => {
      if (e.key === "userName" && e.newValue) {
        setUserName(e.newValue);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();

    if (searchMode === "ai") {
      navigate(trimmed ? `/smart-planner?prompt=${encodeURIComponent(trimmed)}` : "/smart-planner");
      return;
    }

    if (searchMode === "dining") {
      if (!trimmed) {
        navigate("/dine");
      } else if (KNOWN_DISTRICTS.includes(trimmed.toLowerCase())) {
        const formatted = trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
        navigate(`/dine?district=${encodeURIComponent(formatted)}`);
      } else {
        navigate(`/dine?keywords=${encodeURIComponent(trimmed)}`);
      }
      return;
    }

    if (!trimmed) {
      navigate("/search");
    } else if (KNOWN_DISTRICTS.includes(trimmed.toLowerCase())) {
      const formatted = trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
      navigate(`/search?district=${encodeURIComponent(formatted)}`);
    } else {
      navigate(`/search?keywords=${encodeURIComponent(trimmed)}`);
    }
  };

  const handleCategoryClick = (categoryFilter, type = "stay") => {
    if (type === "dine") {
      navigate(`/dine?cuisine=${encodeURIComponent(categoryFilter)}`);
    } else {
      navigate(`/search?category=${encodeURIComponent(categoryFilter)}`);
    }
  };

  const getSearchPlaceholder = () => {
    if (searchMode === "dining") return "Try: Sri Lankan spice dining in Galle, Seafood in Mirissa...";
    if (searchMode === "ai") return "Describe your dream trip: 4 days Kandy, Ella & South Coast...";
    return "Search Galle Fort, Ella, Mirissa, or luxury villas...";
  };

  const visibleExperiences =
    experienceTab === "stays"
      ? STAY_CATEGORIES
      : experienceTab === "dining"
      ? DINING_CATEGORIES
      : [...STAY_CATEGORIES.slice(0, 4), ...DINING_CATEGORIES.slice(0, 2)];

  const handleGlassTilt = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 9;
    const rotateX = (0.5 - y) * 9;
    card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
    card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  };

  const resetGlassTilt = (e) => {
    const card = e.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "0%");
  };

  const getDeckPosition = (index) =>
    (index - activeDeckIdx + HERO_DECK_CARDS.length) % HERO_DECK_CARDS.length;

  const getPlaceImg = (place, idx) =>
    place.image
      ? `${API_BASE_URL}/uploads/places/${place.image}`
      : FALLBACK_PLACE_IMAGES[idx % FALLBACK_PLACE_IMAGES.length];

  const renderLivePlaceCard = (place, idx) => {
    const ratingVal = Number(place.rating || place.stars || 4.8).toFixed(1);
    const priceNum = Number(place.price || 0);
    return (
      <motion.article
        key={place._id || place.id || idx}
        className="slp-live-card"
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        onClick={() => navigate(`/places/${place.id || place._id}`)}
      >
        <div className="slp-live-card-media">
          <img
            src={getPlaceImg(place, idx)}
            alt={place.name}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_PLACE_IMAGES[idx % FALLBACK_PLACE_IMAGES.length];
            }}
          />
          <div className="slp-live-card-scrim" />
          <span className="slp-live-cat-pill">
            <Award size={11} />
            <span>{place.category || place.type || "Signature"}</span>
          </span>
          <span className="slp-live-rating-pill">
            <Star size={12} fill="#c8923a" color="#c8923a" />
            <span>{ratingVal}</span>
          </span>
        </div>

        <div className="slp-live-card-body">
          <h3 className="slp-live-card-title">{place.name}</h3>
          <div className="slp-live-card-loc">
            <MapPin size={13} />
            <span>{place.district || place.location || "Sri Lanka"}</span>
          </div>
          <div className="slp-live-card-foot">
            <div className="slp-live-price">
              {priceNum > 0 ? (
                <>
                  <strong>LKR {priceNum.toLocaleString()}</strong>
                  <span>{place.type === "restaurant" ? " / avg" : " / night"}</span>
                </>
              ) : (
                <strong>Explore sanctuary</strong>
              )}
            </div>
            <span className="slp-live-go">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </motion.article>
    );
  };

  const activeHeroCard = HERO_DECK_CARDS[activeDeckIdx];

  return (
    <div className="slp-page">
      {/* Ceylon Tropical Modernism Atmospheric Canvas */}
      <div className="slp-ambient-bg" aria-hidden="true">
        <div className="slp-mesh-layer" />
        <div className="slp-glow slp-glow-emerald" />
        <div className="slp-glow slp-glow-gold" />
        <div className="slp-glow slp-glow-sand" />
      </div>

      <main className="slp-main">
        {/* ================= 1. AYUBOWAN LIVING PORTAL HERO (IDEA 1 + IDEA 3 MIX) ================= */}
        <section className="slp-hero-section">
          <div className="slp-container">
            <div className={`slp-hero-frame ${activeHeroCard.moodClass}`}>
              {/* IDEA 1: Dynamic Ambient Photo Backdrop Synced to Active 3D Card */}
              <div className="slp-hero-synced-bg" aria-hidden="true">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={activeHeroCard.id}
                    className="slp-hero-synced-photo"
                    style={{ backgroundImage: `url('${activeHeroCard.image}')` }}
                    initial={{ opacity: 0, scale: 1.09 }}
                    animate={{ opacity: 1, scale: 1.03 }}
                    exit={{ opacity: 0, scale: 1.01 }}
                    transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                {/* Warm Bawa Limestone Directional Mist Veil (keeps left typography razor-sharp) */}
                <div className="slp-hero-mist-veil" />
                {/* Tropical Dappled Morning Sunbeams */}
                <div className="slp-hero-sunbeams" />
                {/* Tactile Limestone Paper Grain */}
                <div className="slp-hero-grain" />
              </div>

              {/* IDEA 3: Visible Sri Lanka Topography + Kandyan Heritage Filigree + Lotus Watermark */}
              <div
                className="slp-hero-topo-art"
                style={{ backgroundImage: "url('/explore/topography_sl.svg')" }}
                aria-hidden="true"
              />
              <CeylonHeritageFiligree />
              <div className="slp-lotus-watermark" aria-hidden="true">
                <CeylonLotusIcon size={220} />
              </div>

              <div className="slp-hero-grid">
                {/* LEFT: Ayubowan Heritage Greeting + Command Dock + Trust Metrics */}
                <motion.div
                  className="slp-hero-left"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="slp-ayubowan-pill">
                    <span className="slp-lotus-badge">
                      <CeylonLotusIcon size={14} />
                    </span>
                    <span className="slp-sinhala-greeting">ආයුබෝවන්</span>
                    <span className="slp-pill-sep">·</span>
                    <span>
                      {token && userName !== "Guest"
                        ? `Ayubowan, ${userName.split(" ")[0]}`
                        : "Ayubowan · Pearl of the Indian Ocean"}
                    </span>
                  </div>

                  <h1 className="slp-hero-title">
                    {t("heroTitlePre")} <em className="slp-serif-italic">{t("heroTitleItalic")}</em>{" "}
                    <span className="slp-hero-accent">{t("heroTitlePost")}</span>
                  </h1>

                  <p className="slp-hero-subtitle">
                    {t("heroSubtitle")}
                  </p>

                  {/* Ceylon Glass Command Dock */}
                  <div className="slp-command-dock">
                    <div className="slp-mode-tabs" role="tablist" aria-label="Search Mode">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={searchMode === "stays"}
                        className={`slp-mode-tab ${searchMode === "stays" ? "active" : ""}`}
                        onClick={() => setSearchMode("stays")}
                      >
                        <BedDouble size={14} />
                        <span>{t("stays")}</span>
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={searchMode === "dining"}
                        className={`slp-mode-tab ${searchMode === "dining" ? "active" : ""}`}
                        onClick={() => setSearchMode("dining")}
                      >
                        <UtensilsCrossed size={14} />
                        <span>{t("dining")}</span>
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={searchMode === "ai"}
                        className={`slp-mode-tab ai-tab ${searchMode === "ai" ? "active" : ""}`}
                        onClick={() => setSearchMode("ai")}
                      >
                        <Sparkles size={14} />
                        <span>{t("searchAi")}</span>
                      </button>
                    </div>

                    <form className="slp-search-row" onSubmit={handleHeroSearch}>
                      <div className="slp-input-wrap">
                        <Search size={17} className="slp-input-icon" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder={getSearchPlaceholder()}
                          aria-label="Search destination or experience"
                        />
                      </div>
                      <button type="submit" className="slp-search-submit">
                        <span>{searchMode === "ai" ? `${t("planBtn")} ✨` : t("exploreBtn")}</span>
                        <ArrowRight size={15} />
                      </button>
                    </form>
                  </div>

                  {/* Quick Cultural & Vibe Chips */}
                  <div className="slp-mood-chips">
                    {QUICK_MOODS.map((chip) => (
                      <button
                        key={chip.label}
                        type="button"
                        className="slp-mood-chip"
                        onClick={() => navigate(chip.target)}
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>

                  {/* Balanced Quality Guarantee Strip */}
                  <div className="slp-trust-strip">
                    {HERO_TRUST_METRICS.map((item) => {
                      const IconComp = item.icon;
                      return (
                        <div key={item.label} className="slp-trust-item">
                          <span className="slp-trust-icon">
                            <IconComp size={15} />
                          </span>
                          <div>
                            <strong>{item.value}</strong>
                            <span>{item.label}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>

                {/* RIGHT: 3D Frosted Glass Sri Lanka Showcase Deck */}
                <motion.div
                  className="slp-hero-right"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setIsDeckPaused(true)}
                  onMouseLeave={() => setIsDeckPaused(false)}
                >
                  <div className="slp-deck-stage">
                    {HERO_DECK_CARDS.map((card, idx) => {
                      const pos = getDeckPosition(idx);
                      const isFront = pos === 0;
                      return (
                        <motion.div
                          key={card.id}
                          className={`slp-deck-card pos-${pos}`}
                          animate={{
                            x: pos === 0 ? 0 : pos === 1 ? (isMobileViewport ? 22 : 50) : isMobileViewport ? 12 : 26,
                            y: pos === 0 ? 0 : pos === 1 ? (isMobileViewport ? 12 : 18) : isMobileViewport ? -12 : -18,
                            rotate: pos === 0 ? -1.2 : pos === 1 ? (isMobileViewport ? 3.5 : 4.8) : isMobileViewport ? 6.5 : 8.8,
                            scale: pos === 0 ? 1 : pos === 1 ? 0.91 : 0.85,
                            zIndex: pos === 0 ? 30 : pos === 1 ? 20 : 10,
                            opacity: pos === 0 ? 1 : pos === 1 ? 0.94 : 0.8,
                          }}
                          whileHover={
                            isFront
                              ? { y: -6, rotate: -0.5, scale: 1.015 }
                              : { scale: pos === 1 ? 0.93 : 0.87 }
                          }
                          transition={{ type: "spring", stiffness: 220, damping: 24 }}
                          onClick={() => {
                            if (isFront) {
                              navigate(card.target);
                            } else {
                              setActiveDeckIdx(idx);
                            }
                          }}
                        >
                          <div className="slp-deck-inner-frame">
                            <img
                              src={card.image}
                              alt={card.title}
                              className="slp-deck-img"
                              style={{ objectPosition: card.position }}
                            />
                            <div className="slp-deck-vignette" />

                            <div className="slp-deck-top-row">
                              <span className="slp-glass-badge">
                                <CeylonLotusIcon size={12} /> {card.tag}
                              </span>
                              {isFront && (
                                <span className="slp-deck-open-pill" title="Explore">
                                  <ArrowUpRight size={15} />
                                </span>
                              )}
                            </div>

                            <div className="slp-deck-bottom">
                              <div className="slp-deck-meta-pill">
                                <span className="slp-deck-chip-strong">{card.badge}</span>
                                <span className="slp-dot-sep">·</span>
                                <MapPin size={12} />
                                <span>{card.location.split("·")[0].trim()}</span>
                                <span className="slp-dot-sep">·</span>
                                <Star size={12} fill="#e5ba6e" color="#e5ba6e" />
                                <span>{card.rating}</span>
                              </div>
                              <h3 className="slp-deck-card-title">{card.title}</h3>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Clean Zero-Overlap Gallery Caption Bar + Ceylon Excellence Seal */}
                  <div className="slp-deck-footer-bar">
                    <div className="slp-deck-controls" aria-label="Featured cards">
                      <span className="slp-deck-counter">
                        0{activeDeckIdx + 1} / 0{HERO_DECK_CARDS.length}
                      </span>
                      {HERO_DECK_CARDS.map((card, idx) => (
                        <button
                          key={card.id}
                          type="button"
                          className={`slp-deck-dot ${idx === activeDeckIdx ? "active" : ""}`}
                          onClick={() => setActiveDeckIdx(idx)}
                          aria-label={`Show ${card.title}`}
                        />
                      ))}
                    </div>

                    <div className="slp-island-seal-pill">
                      <span className="slp-island-seal-mini">
                        <Award size={13} />
                      </span>
                      <span>4.9★ Ceylon Curated</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 2. FOUR WORLDS OF SRI LANKA — CULTURAL WONDER RIBBON ================= */}
        <section className="slp-worlds-section">
          <div className="slp-container">
            <div className="slp-worlds-grid">
              {ISLAND_WORLDS.map((world) => (
                <motion.button
                  key={world.title}
                  type="button"
                  className="slp-world-pill-card"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  onClick={() => navigate(world.target)}
                >
                  <div className="slp-world-thumb">
                    <img src={world.image} alt={world.title} />
                  </div>
                  <div className="slp-world-copy">
                    <strong>{world.title}</strong>
                    <span>{world.places}</span>
                  </div>
                  <span className="slp-world-arrow">
                    <ArrowUpRight size={14} />
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ACTIVE TRIP BANNER (IF LOGGED IN WITH ACTIVE TRIP) ================= */}
        <AnimatePresence>
          {activeTrip && (
            <section className="slp-section slp-compact-section">
              <div className="slp-container">
                <motion.div
                  className="slp-active-trip-banner"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onClick={() => navigate("/smart-planner")}
                >
                  <div className="slp-active-trip-left">
                    <span className="slp-trip-pill">ACTIVE CEYLON JOURNEY ✨</span>
                    <h3>{activeTrip.tripTitle}</h3>
                    <p>
                      {activeTrip.dailyPlans?.length || 0} Days ·{" "}
                      {activeTrip.totalDistanceKm || 0} km planned — pick up right where you left off.
                    </p>
                  </div>
                  <button type="button" className="slp-trip-resume-btn">
                    <span>Resume Journey</span>
                    <ArrowRight size={15} />
                  </button>
                </motion.div>
              </div>
            </section>
          )}
        </AnimatePresence>

        {/* ================= 3. KINETIC DUAL PORTAL (STAYS × DINING) ================= */}
        <section className="slp-section">
          <div className="slp-container">
            <div className="slp-section-head">
              <div>
                <span className="slp-eyebrow">
                  <CeylonLotusIcon size={13} /> {t("choosePortalEyebrow")}
                </span>
                <h2 className="slp-section-title">
                  {t("choosePortalPre")} <em className="slp-serif-italic">{t("choosePortalItalic")}</em>
                </h2>
                <p className="slp-section-sub">
                  {t("choosePortalSub")}
                </p>
              </div>
            </div>

            <div className="slp-dual-portal-grid">
              {/* STAYS PORTAL */}
              <motion.div
                className="slp-portal-card"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                onClick={() => navigate("/search")}
              >
                <img
                  src="/explore/stays_portal_ceylon.jpg"
                  alt="Luxury Stays"
                  className="slp-portal-img"
                  style={{ objectPosition: "center 52%" }}
                />
                <div className="slp-portal-overlay" />
                <div className="slp-portal-inner-frame" aria-hidden="true" />

                <div className="slp-portal-top">
                  <span className="slp-portal-feature-pill">
                    <Eye size={13} />
                    <span>360° Virtual Tour</span>
                  </span>
                  <span className="slp-portal-badge-tag">VR READY</span>
                </div>

                <div className="slp-portal-bottom">
                  <div className="slp-portal-kicker-row">
                    <span className="slp-portal-kicker-line" aria-hidden="true" />
                    <span className="slp-portal-kicker">{t("staysCollection")}</span>
                  </div>
                  <h3 className="slp-portal-heading">
                    {t("staysHeadingPre")} <em className="slp-portal-serif">{t("staysHeadingItalic")}</em>
                  </h3>
                  <p className="slp-portal-desc">
                    {t("staysDesc")}
                  </p>
                  <div className="slp-portal-footer">
                    <span className="slp-portal-cta-btn">
                      <span>{t("bookStay")}</span>
                      <span className="slp-portal-cta-arrow">
                        <ArrowUpRight size={15} />
                      </span>
                    </span>
                    <span className="slp-portal-meta">{t("instantConfirm")}</span>
                  </div>
                </div>
              </motion.div>

              {/* DINING PORTAL */}
              <motion.div
                className="slp-portal-card"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                onClick={() => navigate("/dine")}
              >
                <img
                  src="/explore/dining_portal_ceylon.jpg"
                  alt="Culinary Wonders"
                  className="slp-portal-img"
                  style={{ objectPosition: "center 48%" }}
                />
                <div className="slp-portal-overlay" />
                <div className="slp-portal-inner-frame" aria-hidden="true" />

                <div className="slp-portal-top">
                  <span className="slp-portal-feature-pill">
                    <LayoutGrid size={13} />
                    <span>2D Table Floor Plan</span>
                  </span>
                  <span className="slp-portal-badge-tag">LIVE FLOOR PLAN</span>
                </div>

                <div className="slp-portal-bottom">
                  <div className="slp-portal-kicker-row">
                    <span className="slp-portal-kicker-line" aria-hidden="true" />
                    <span className="slp-portal-kicker">{t("diningCollection")}</span>
                  </div>
                  <h3 className="slp-portal-heading">
                    {t("diningHeadingPre")} <em className="slp-portal-serif">{t("diningHeadingItalic")}</em>
                  </h3>
                  <p className="slp-portal-desc">
                    {t("diningDesc")}
                  </p>
                  <div className="slp-portal-footer">
                    <span className="slp-portal-cta-btn">
                      <span>{t("reserveTable")}</span>
                      <span className="slp-portal-cta-arrow">
                        <ArrowUpRight size={15} />
                      </span>
                    </span>
                    <span className="slp-portal-meta">{t("pickTable")}</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* CEYLON EMERALD & GOLD AI SMART PLANNER BAR */}
            <motion.div
              className="slp-ai-connector"
              whileHover={{ y: -2 }}
              onClick={() => navigate("/smart-planner")}
            >
              <div className="slp-ai-connector-copy">
                <span className="slp-ai-spark-icon">
                  <Sparkles size={18} />
                </span>
                <div>
                  <strong>{t("aiPlannerTitle")}</strong>
                  <span>
                    {t("aiPlannerSub")}
                  </span>
                </div>
              </div>
              <button type="button" className="slp-ai-launch-btn">
                <span>{t("craftJourney")}</span>
                <ArrowRight size={15} />
              </button>
            </motion.div>
          </div>
        </section>

        {/* ================= 4. LIVE SIGNATURE PLACES FROM MYSQL ================= */}
        {places.length > 0 && (
          <section className="slp-section slp-band-warm">
            <div className="slp-container">
              <div className="slp-section-head">
                <div>
                  <span className="slp-eyebrow slp-eyebrow-gold">
                    <Award size={13} /> FINDPLACE SIGNATURE SELECTION
                  </span>
                  <h2 className="slp-section-title">
                    Most Loved <em className="slp-serif-italic">Right Now</em>
                  </h2>
                  <p className="slp-section-sub">
                    Hand-verified Sri Lankan stays and dining spaces guests rave about most
                  </p>
                </div>
                <button
                  type="button"
                  className="slp-link-more"
                  onClick={() => navigate("/search")}
                >
                  <span>Explore collection</span>
                  <ChevronRight size={15} />
                </button>
              </div>
              <div className="slp-live-places-grid">
                {places.slice(0, 4).map((place, idx) => renderLivePlaceCard(place, idx))}
              </div>
            </div>
          </section>
        )}

        {/* HAND-PICKED FOR LOGGED-IN USER */}
        {token && recommended.length > 0 && (
          <section className="slp-section">
            <div className="slp-container">
              <div className="slp-section-head">
                <div>
                  <span className="slp-eyebrow">PERSONALIZED FOR YOU</span>
                  <h2 className="slp-section-title">
                    Hand-Picked <em className="slp-serif-italic">Matches</em>
                  </h2>
                  <p className="slp-section-sub">Curated from your saved favorites and island tastes</p>
                </div>
              </div>
              <div className="slp-live-places-grid">
                {recommended.slice(0, 4).map((place, idx) => renderLivePlaceCard(place, idx))}
              </div>
            </div>
          </section>
        )}

        {/* ================= 5. UNIFIED SWITCHABLE EXPERIENCES DECK ================= */}
        <section className="slp-section">
          <div className="slp-container">
            <div className="slp-section-head slp-head-wrap">
              <div>
                <span className="slp-eyebrow">CURATED CATEGORIES</span>
                <h2 className="slp-section-title">
                  Explore <em className="slp-serif-italic">Experiences</em>
                </h2>
                <p className="slp-section-sub">
                  Switch effortlessly between architectural stays and authentic Sri Lankan flavors
                </p>
              </div>

              <div className="slp-segment-toggle" role="tablist" aria-label="Experience type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={experienceTab === "all"}
                  className={`slp-seg-btn ${experienceTab === "all" ? "active" : ""}`}
                  onClick={() => setExperienceTab("all")}
                >
                  Featured
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={experienceTab === "stays"}
                  className={`slp-seg-btn ${experienceTab === "stays" ? "active" : ""}`}
                  onClick={() => setExperienceTab("stays")}
                >
                  Places to Stay
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={experienceTab === "dining"}
                  className={`slp-seg-btn ${experienceTab === "dining" ? "active" : ""}`}
                  onClick={() => setExperienceTab("dining")}
                >
                  Dining Vibes
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={experienceTab}
                className="slp-experiences-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {visibleExperiences.map((cat) => (
                  <motion.div
                    key={`${cat.type}-${cat.name}`}
                    className="slp-exp-card"
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    onClick={() => handleCategoryClick(cat.filter, cat.type)}
                  >
                    <img
                      src={cat.icon}
                      alt={cat.name}
                      className="slp-exp-img"
                      style={{ objectPosition: cat.pos }}
                    />
                    <div className="slp-exp-gradient" />
                    <span className="slp-exp-type-dot">
                      {cat.type === "stay" ? "Stay" : "Dining"}
                    </span>
                    <div className="slp-exp-info">
                      <h3>{cat.name}</h3>
                      <span>{cat.subtitle}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ================= 6. LIGHT 3D FROSTED GLASS SHOWCASE — TRENDING DESTINATIONS ================= */}
        <section className="slp-section slp-destinations-section">
          <div className="slp-container">
            <div className="slp-glass-dest-showcase">
              <div className="slp-section-head slp-head-wrap">
                <div>
                  <span className="slp-eyebrow">
                    <CeylonLotusIcon size={13} /> ISLAND HIGHLIGHTS
                  </span>
                  <h2 className="slp-section-title">
                    Trending <em className="slp-serif-italic">Destinations</em>
                  </h2>
                  <p className="slp-section-sub">
                    Iconic coastal forts, palm lagoons &amp; sacred hill towns beloved across Sri Lanka
                  </p>
                </div>
                <button
                  type="button"
                  className="slp-link-more"
                  onClick={() => navigate("/search")}
                >
                  <Compass size={15} />
                  <span>Explore all districts</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="slp-bento-mosaic">
                {TRENDING_DESTINATIONS.map((dest, idx) => (
                  <motion.div
                    key={dest.name}
                    className={`slp-bento-tile-shell ${dest.areaClass}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                  >
                    <div
                      className="slp-bento-glass-card"
                      onMouseMove={handleGlassTilt}
                      onMouseLeave={resetGlassTilt}
                      onClick={() =>
                        navigate(`/search?district=${encodeURIComponent(dest.district)}`)
                      }
                    >
                      <div className="slp-bento-media-frame">
                        <img
                          src={dest.image}
                          alt={dest.name}
                          className="slp-bento-img"
                          style={{ objectPosition: dest.pos }}
                        />
                        <div className="slp-bento-overlay" />
                        <div className="slp-bento-glare" aria-hidden="true" />

                        <div className="slp-bento-top">
                          <span className="slp-bento-tag">{dest.tag}</span>
                          <span className="slp-bento-arrow">
                            <ArrowUpRight size={15} />
                          </span>
                        </div>

                        <div className="slp-bento-glass-dock">
                          <div>
                            <h3>{dest.name}</h3>
                            <span className="slp-bento-sub">{dest.subtitle}</span>
                          </div>
                          <span className="slp-bento-lk-pill">
                            <MapPin size={11} /> Sri Lanka
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default CustomerDashboard;
