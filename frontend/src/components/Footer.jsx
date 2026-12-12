import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowUpRight } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Domestic cities");

  const destinationData = {
    "Domestic cities": [
      "Ella hotels", "Kandy hotels", "Nuwara Eliya hotels", "Bentota hotels", "Weligama hotels",
      "Mirissa hotels", "Hatton hotels", "Galle hotels", "Anuradhapura hotels", "Negombo hotels",
      "Haputale hotels", "Ahangama hotels", "Polonnaruwa hotels", "Jaffna hotels", "Colombo hotels",
      "Pasikuda hotels", "Hikkaduwa hotels", "Habarana hotels", "Trincomalee hotels", "Tangalle hotels"
    ],
    "Coastal Gems": [
      "Bentota resorts", "Mirissa villas", "Hikkaduwa cabanas", "Trincomalee hotels", "Tangalle resorts",
      "Arugam Bay surf stays", "Weligama villas", "Matara hotels", "Pasikuda resorts", "Kalpitiya camps",
      "Dickwella villas", "Nilaveli hotels", "Unawatuna villas", "Ahungalla hotels", "Beruwala resorts"
    ],
    "Nature & Culture": [
      "Sigiriya lodges", "Dambulla hotels", "Yala safari camps", "Wilpattu lodges", "Udawalawa stays",
      "Belihuloya eco resorts", "Knuckles forest lodges", "Kitulgala adventure camps", "Sinharaja eco lodges", "Ella cabanas"
    ]
  };

  const handleLinkClick = (e, label) => {
    e.preventDefault();
    const keyword = label.split(" ")[0];
    navigate(`/search?keywords=${encodeURIComponent(keyword)}`);
  };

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
              {Object.keys(destinationData).map((tab) => (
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
            {destinationData[activeTab].map((item, idx) => (
              <a
                key={idx}
                href={`/search?keywords=${encodeURIComponent(item.split(" ")[0])}`}
                onClick={(e) => handleLinkClick(e, item)}
                className="slp-footer-link"
              >
                <span>{item}</span>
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
