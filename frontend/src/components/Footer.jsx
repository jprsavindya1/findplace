import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { MapPin, ArrowUpRight } from "lucide-react";
import { API_BASE_URL } from "../apiConfig";
import "./Footer.css";

const FALLBACK_DESTINATION_DATA = {
  "Domestic cities": [
    { label: "Ella hotels", search_keyword: "Ella" },
    { label: "Kandy hotels", search_keyword: "Kandy" },
    { label: "Nuwara Eliya hotels", search_keyword: "Nuwara Eliya" },
    { label: "Bentota hotels", search_keyword: "Bentota" },
    { label: "Weligama hotels", search_keyword: "Weligama" },
    { label: "Mirissa hotels", search_keyword: "Mirissa" },
    { label: "Hatton hotels", search_keyword: "Hatton" },
    { label: "Galle hotels", search_keyword: "Galle" },
    { label: "Anuradhapura hotels", search_keyword: "Anuradhapura" },
    { label: "Negombo hotels", search_keyword: "Negombo" },
    { label: "Haputale hotels", search_keyword: "Haputale" },
    { label: "Ahangama hotels", search_keyword: "Ahangama" },
    { label: "Polonnaruwa hotels", search_keyword: "Polonnaruwa" },
    { label: "Jaffna hotels", search_keyword: "Jaffna" },
    { label: "Colombo hotels", search_keyword: "Colombo" },
    { label: "Pasikuda hotels", search_keyword: "Pasikuda" },
    { label: "Hikkaduwa hotels", search_keyword: "Hikkaduwa" },
    { label: "Habarana hotels", search_keyword: "Habarana" },
    { label: "Trincomalee hotels", search_keyword: "Trincomalee" },
    { label: "Tangalle hotels", search_keyword: "Tangalle" },
  ],
  "Coastal Gems": [
    { label: "Bentota resorts", search_keyword: "Bentota" },
    { label: "Mirissa villas", search_keyword: "Mirissa" },
    { label: "Hikkaduwa cabanas", search_keyword: "Hikkaduwa" },
    { label: "Trincomalee hotels", search_keyword: "Trincomalee" },
    { label: "Tangalle resorts", search_keyword: "Tangalle" },
    { label: "Arugam Bay surf stays", search_keyword: "Arugam Bay" },
    { label: "Weligama villas", search_keyword: "Weligama" },
    { label: "Matara hotels", search_keyword: "Matara" },
    { label: "Pasikuda resorts", search_keyword: "Pasikuda" },
    { label: "Kalpitiya camps", search_keyword: "Kalpitiya" },
    { label: "Dickwella villas", search_keyword: "Dickwella" },
    { label: "Nilaveli hotels", search_keyword: "Nilaveli" },
    { label: "Unawatuna villas", search_keyword: "Unawatuna" },
    { label: "Ahungalla hotels", search_keyword: "Ahungalla" },
    { label: "Beruwala resorts", search_keyword: "Beruwala" },
  ],
  "Nature & Culture": [
    { label: "Sigiriya lodges", search_keyword: "Sigiriya" },
    { label: "Dambulla hotels", search_keyword: "Dambulla" },
    { label: "Yala safari camps", search_keyword: "Yala" },
    { label: "Wilpattu lodges", search_keyword: "Wilpattu" },
    { label: "Udawalawa stays", search_keyword: "Udawalawa" },
    { label: "Belihuloya eco resorts", search_keyword: "Belihuloya" },
    { label: "Knuckles forest lodges", search_keyword: "Knuckles" },
    { label: "Kitulgala adventure camps", search_keyword: "Kitulgala" },
    { label: "Sinharaja eco lodges", search_keyword: "Sinharaja" },
    { label: "Ella cabanas", search_keyword: "Ella" },
  ],
};

const Footer = () => {
  const navigate = useNavigate();
  const [destinationData, setDestinationData] = useState(FALLBACK_DESTINATION_DATA);
  const [activeTab, setActiveTab] = useState("Domestic cities");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/admin/popular-links`)
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          const grouped = {};
          res.data.forEach((row) => {
            if (!grouped[row.category]) grouped[row.category] = [];
            grouped[row.category].push({
              id: row.id,
              label: row.label,
              search_keyword: row.search_keyword || row.label.split(" ")[0],
            });
          });
          setDestinationData(grouped);
          const keys = Object.keys(grouped);
          if (keys.length > 0 && !grouped[activeTab]) {
            setActiveTab(keys[0]);
          }
        }
      })
      .catch(() => {
        // Keep fallback destination data if offline
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    const keyword = item.search_keyword || item.label.split(" ")[0];
    navigate(`/search?keywords=${encodeURIComponent(keyword)}`);
  };

  const tabKeys = Object.keys(destinationData);
  const currentItems = destinationData[activeTab] || [];

  return (
    <footer className="slp-footer-root">
      <div className="slp-footer-shell">
        <div className="slp-footer-inner">
          <div className="slp-footer-top">
            <div>
              <h2 className="slp-footer-title">Popular with travelers from Sri Lanka</h2>
              <p className="slp-footer-sub">
                Quick jump to trending coastal towns, misty hill retreats, and heritage stays
              </p>
            </div>
            <div className="slp-footer-tabs" role="tablist" aria-label="Footer regions">
              {tabKeys.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`slp-footer-tab ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="slp-footer-grid">
            {currentItems.map((item, idx) => (
              <a
                key={item.id || idx}
                href={`/search?keywords=${encodeURIComponent(item.search_keyword || item.label.split(" ")[0])}`}
                onClick={(e) => handleLinkClick(e, item)}
                className="slp-footer-link"
              >
                <span>{item.label}</span>
                <ArrowUpRight size={13} className="slp-footer-link-ico" />
              </a>
            ))}
          </div>

          <div className="slp-footer-bottom">
            <div className="slp-footer-brand">
              <span className="slp-footer-pin">
                <MapPin size={13} />
              </span>
              <span>
                <strong>FindPlace</strong> · Curated Sri Lanka Travel
              </span>
            </div>
            <span className="slp-footer-copy">
              © {new Date().getFullYear()} FindPlace. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
