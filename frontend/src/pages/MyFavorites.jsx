import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { Heart, MapPin, Star, Trash2 } from "lucide-react";
import { API_BASE_URL } from "../apiConfig";
import { useLanguage } from "../context/LanguageContext";
import PlaceCard from "../components/PlaceCard";
import "./CustomerDashboard.css"; // Reuse dashboard styles for consistency

function MyFavorites() {
  const { t } = useLanguage();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await axios.get(`${API_BASE_URL}/api/favorites`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFavorites(res.data);
    } catch (err) {
      console.error("Error fetching favorites:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  return (
    <div className="slp-page" style={{ paddingBottom: "80px" }}>
      <div className="slp-container" style={{ paddingTop: "16px" }}>
        <div className="slp-section-head" style={{ marginBottom: "22px" }}>
          <div>
            <span className="slp-eyebrow">{t("savedEyebrow")} • {favorites.length}</span>
            <h2 className="slp-section-title">
              {t("myFavoritesPre")} <em className="slp-serif-italic">{t("myFavoritesItalic")}</em>
            </h2>
            <p className="slp-section-sub">
              {t("myFavoritesSub")}
            </p>
          </div>
        </div>

        {loading ? (
          <div style={{ padding: "48px 0", textAlign: "center", color: "var(--slp-muted)" }}>
            Loading your favorite spots...
          </div>
        ) : favorites.length === 0 ? (
          <div
            style={{
              padding: "64px 24px",
              textAlign: "center",
              background: "var(--slp-surface)",
              borderRadius: "24px",
              border: "1px solid var(--slp-border-gold)",
              boxShadow: "var(--slp-shadow-sm)",
            }}
          >
            <Heart size={36} style={{ color: "var(--slp-gold)", marginBottom: "12px" }} />
            <h3 style={{ fontSize: "1.4rem", color: "var(--slp-text)", margin: "0 0 8px" }}>
              No favorites yet
            </h3>
            <p style={{ color: "var(--slp-muted)", margin: 0 }}>
              Start exploring and click the heart icon to save places you love.
            </p>
          </div>
        ) : (
          <div
            className="favorites-grid-wrapper"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "22px",
              width: "100%",
            }}
          >
            <AnimatePresence>
              {favorites.map((place) => (
                <motion.div
                  key={place.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  layout
                >
                  <PlaceCard
                    place={place}
                    isFavoriteView={true}
                    onFavoriteToggle={fetchFavorites}
                    horizontal={false}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyFavorites;
