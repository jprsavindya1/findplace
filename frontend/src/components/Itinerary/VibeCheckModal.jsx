import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Map, Coffee, Compass, MapPin, Clock, Plus, Minus, Calendar,
  User, Users, Baby, UsersRound, Bus, Car, Train,
  Accessibility, Coins, Banknote, Gem, Star, Sparkles, ShieldCheck, ArrowLeft
} from 'lucide-react';
import './VibeCheck.css';

const VibeCheckModal = ({ onClose, onSubmit }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState({
    baseLocation: 'Colombo',
    endLocation: 'Galle',
    durationDays: 3,
    departureDate: new Date().toISOString().split('T')[0],
    departureTime: '08:00',
    companions: '',
    vibe: '',
    transport: '',
    diet: '',
    wheelchair: false,
    budget: '',
    mustVisitPlaces: '',
    partySize: 1
  });

  const handleNext = () => setStep(step + 1);
  const handleSubmit = () => onSubmit(preferences);

  const updatePref = (key, val) => {
    setPreferences(prev => ({ ...prev, [key]: val }));
  };

  const handleDurationChange = (delta) => {
    const newVal = preferences.durationDays + delta;
    if (newVal >= 1 && newVal <= 14) {
      updatePref('durationDays', newVal);
    }
  };

  const handlePartySizeChange = (delta) => {
    const newVal = preferences.partySize + delta;
    if (newVal >= 1 && newVal <= 25) {
      updatePref('partySize', newVal);
    }
  };

  return (
    <div className="vibe-modal-overlay">
      {/* Atmospheric Ceylon Scenic & Topographic Backdrop */}
      <div
        className="vibe-backdrop-scenic"
        style={{ backgroundImage: "url('/explore/smart_planner_bg.jpg')" }}
        aria-hidden="true"
      />
      <div className="vibe-backdrop-photo" aria-hidden="true" />
      <div className="vibe-backdrop-topo" aria-hidden="true" />

      <div className="vibe-studio-shell">
        {/* LEFT: TRUST & VISUAL SRI LANKA SHOWCASE */}
        <motion.div
          className="vibe-showcase-panel"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button
            type="button"
            className="vibe-back-explore"
            onClick={() => navigate('/customer')}
          >
            <ArrowLeft size={15} />
            <span>Back to Explore</span>
          </button>

          <div className="vibe-showcase-badge">
            <Sparkles size={13} />
            <span>AI CEYLON ROUTE STUDIO</span>
          </div>

          <h1 className="vibe-showcase-title">
            Craft Your <em className="vibe-showcase-serif">Sri Lanka</em> Journey
          </h1>
          <p className="vibe-showcase-sub">
            Powered by Gemini AI &amp; verified FindPlace stays, oceanfront dining tables, and real island road distances.
          </p>

          <div className="vibe-collage-grid">
            <div className="vibe-collage-card">
              <img src="/destinations/galle.png" alt="Galle Coast" />
              <span>Galle Coast</span>
            </div>
            <div className="vibe-collage-card">
              <img src="/destinations/sigiriya.png" alt="Sigiriya Heritage" />
              <span>Sigiriya Heritage</span>
            </div>
            <div className="vibe-collage-card">
              <img src="/destinations/ella.png" alt="Ella Highlands" />
              <span>Ella Highlands</span>
            </div>
            <div className="vibe-collage-card">
              <img src="/explore/dining_portal_ceylon.jpg" alt="Ceylon Dining" />
              <span>Ceylon Dining</span>
            </div>
          </div>

          <div className="vibe-trust-list">
            <div className="vibe-trust-item">
              <ShieldCheck size={16} />
              <span>Verified GPS coordinates &amp; LKR fuel cost estimates</span>
            </div>
            <div className="vibe-trust-item">
              <Map size={16} />
              <span>Day-by-day interactive route map &amp; weather</span>
            </div>
            <div className="vibe-trust-item">
              <Compass size={16} />
              <span>Tailored to your pace, diet &amp; travel companions</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: 5-STEP WIZARD */}
        <motion.div
          className="vibe-modal"
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
        >
        <div className="vibe-header">
          <h2>Plan Your Next Adventure ✨</h2>
          <p>Step {step} of 5 - Let AI craft the perfect itinerary.</p>
          <div className="progress-bar">
             <div className="progress-fill" style={{ width: `${(step / 5) * 100}%` }}></div>
          </div>
        </div>

        <div className="vibe-body">
          {/* STEP 1: Core Logistics */}
          {step === 1 && (
            <motion.div className="step-content" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
              <h3>What is your route?</h3>
              <div style={{display: 'flex', gap: '1rem', marginBottom: '1.5rem'}}>
                 <div className="input-group" style={{flex: 1, marginBottom: 0}}>
                    <MapPin className="input-icon" size={20} color="#4ade80" />
                    <input 
                      type="text" 
                      value={preferences.baseLocation}
                      onChange={(e) => updatePref('baseLocation', e.target.value)}
                      placeholder="Start Point (e.g. Airport)"
                      className="vibe-text-input"
                    />
                 </div>
                 <div className="input-group" style={{flex: 1, marginBottom: 0}}>
                    <MapPin className="input-icon" size={20} color="#f87171" />
                    <input 
                      type="text" 
                      value={preferences.endLocation}
                      onChange={(e) => updatePref('endLocation', e.target.value)}
                      placeholder="Final Destination (e.g. Ella)"
                      className="vibe-text-input"
                    />
                 </div>
              </div>

              <h3 className="mt-4">How many days is your trip?</h3>
              <div className="counter-group">
                 <button onClick={() => handleDurationChange(-1)} className="counter-btn"><Minus size={20}/></button>
                 <div className="counter-display">
                    <Clock size={20} className="mr-2" />
                    <span>{preferences.durationDays} Days</span>
                 </div>
                 <button onClick={() => handleDurationChange(1)} className="counter-btn"><Plus size={20}/></button>
              </div>

              <h3 className="mt-4">When are you departing?</h3>
              <div style={{display: 'flex', gap: '1rem'}}>
                 <div className="input-group" style={{flex: 1, marginBottom: 0}}>
                    <Calendar className="input-icon" size={20} />
                    <input 
                      type="date" 
                      value={preferences.departureDate}
                      onChange={(e) => updatePref('departureDate', e.target.value)}
                      className="vibe-text-input"
                    />
                 </div>
                 <div className="input-group" style={{flex: 1, marginBottom: 0}}>
                    <Clock className="input-icon" size={20} />
                    <input 
                      type="time" 
                      value={preferences.departureTime}
                      onChange={(e) => updatePref('departureTime', e.target.value)}
                      className="vibe-text-input"
                    />
                 </div>
              </div>

              <div className="actions mt-6">
                <button className="primary-btn" onClick={handleNext} disabled={!preferences.baseLocation || !preferences.endLocation}>Next</button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Companions */}
          {step === 2 && (
            <motion.div className="step-content" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
              <h3 className="vibe-step-title">Who is traveling with you?</h3>
              <div className="options-grid">
                <button className={`companion-btn ${preferences.companions === 'solo' ? 'active' : ''}`} onClick={() => { updatePref('companions', 'solo'); updatePref('partySize', 1); }}>
                  <User size={24} />
                  <span>Solo</span>
                </button>
                <button className={`companion-btn ${preferences.companions === 'couple' ? 'active' : ''}`} onClick={() => { updatePref('companions', 'couple'); updatePref('partySize', 2); }}>
                  <Users size={24} />
                  <span>Couple</span>
                </button>
                <button className={`companion-btn ${preferences.companions === 'family' ? 'active' : ''}`} onClick={() => updatePref('companions', 'family')}>
                  <Baby size={24} />
                  <span>Family (with Kids)</span>
                </button>
                <button className={`companion-btn ${preferences.companions === 'friends' ? 'active' : ''}`} onClick={() => updatePref('companions', 'friends')}>
                  <UsersRound size={24} />
                  <span>Friends Group</span>
                </button>
              </div>

              {(preferences.companions === 'family' || preferences.companions === 'friends') && (
                <motion.div className="member-counter-section" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                   <h3 className="vibe-step-title mt-6">How many members?</h3>
                   <div className="counter-group">
                      <button onClick={() => handlePartySizeChange(-1)} className="counter-btn"><Minus size={18}/></button>
                      <div className="counter-display">
                          <Users size={18} className="mr-2" />
                          <span>{preferences.partySize} People</span>
                      </div>
                      <button onClick={() => handlePartySizeChange(1)} className="counter-btn"><Plus size={18}/></button>
                   </div>
                </motion.div>
              )}

              <div className="actions mt-6">
                <button className="secondary-btn" onClick={() => setStep(1)}>Back</button>
                <button className="primary-btn" onClick={handleNext} disabled={!preferences.companions}>Next</button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Vibe & Transport */}
          {step === 3 && (
            <motion.div className="step-content" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
              <h3 className="vibe-step-title">What's your travel vibe?</h3>
              <div className="options-grid small-grid">
                <button className={`option-btn ${preferences.vibe === 'relaxing' ? 'active' : ''}`} onClick={() => updatePref('vibe', 'relaxing')}>
                  <Coffee size={20} /><span>Relaxing</span>
                </button>
                <button className={`option-btn ${preferences.vibe === 'adventure' ? 'active' : ''}`} onClick={() => updatePref('vibe', 'adventure')}>
                  <Compass size={20} /><span>Adventure</span>
                </button>
                <button className={`option-btn ${preferences.vibe === 'culture' ? 'active' : ''}`} onClick={() => updatePref('vibe', 'culture')}>
                  <Map size={20} /><span>Culture</span>
                </button>
              </div>

              <h3 className="vibe-step-title mt-6">Preferred mode of transport?</h3>
              <div className="options-grid">
                <button className={`option-btn ${preferences.transport === 'private' ? 'active' : ''}`} onClick={() => updatePref('transport', 'private')}>
                  <Car size={20} /><span>Private Car/Uber</span>
                </button>
                <button className={`option-btn ${preferences.transport === 'public' ? 'active' : ''}`} onClick={() => updatePref('transport', 'public')}>
                  <Bus size={20} /><span>Public Transport</span>
                </button>
                <button className={`option-btn ${preferences.transport === 'tuktuk' ? 'active' : ''}`} onClick={() => updatePref('transport', 'tuktuk')}>
                  <Train size={20} /><span>Tuk-Tuk & Local</span>
                </button>
              </div>

              <div className="actions mt-6">
                <button className="secondary-btn" onClick={() => setStep(2)}>Back</button>
                <button className="primary-btn" onClick={handleNext} disabled={!preferences.vibe || !preferences.transport}>Next</button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Dietary & Accessibility */}
          {step === 4 && (
            <motion.div className="step-content" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
              <h3 className="vibe-step-title">What are your dietary preferences?</h3>
              <div className="options-grid small-grid">
                <button className={`option-btn ${preferences.diet === 'any' ? 'active' : ''}`} onClick={() => updatePref('diet', 'any')}>🍽️ Anything</button>
                <button className={`option-btn ${preferences.diet === 'vegetarian' ? 'active' : ''}`} onClick={() => updatePref('diet', 'vegetarian')}>🥗 Vegetarian</button>
                <button className={`option-btn ${preferences.diet === 'seafood' ? 'active' : ''}`} onClick={() => updatePref('diet', 'seafood')}>🦐 Seafood</button>
                <button className={`option-btn ${preferences.diet === 'halal' ? 'active' : ''}`} onClick={() => updatePref('diet', 'halal')}>🥩 Halal</button>
              </div>

              <h3 className="vibe-step-title mt-6">Accessibility Needs</h3>
              <div className="toggle-row luxury-toggle">
                 <div className="toggle-info">
                   <Accessibility size={22} color="#38bdf8"/>
                   <span>Wheelchair access required?</span>
                 </div>
                 <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={preferences.wheelchair} 
                      onChange={(e) => updatePref('wheelchair', e.target.checked)}
                    />
                    <span className="slider round"></span>
                 </label>
              </div>

              <div className="actions mt-6">
                <button className="secondary-btn" onClick={() => setStep(3)}>Back</button>
                <button className="primary-btn" onClick={handleNext} disabled={!preferences.diet}>Next</button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Budget & Must Visit */}
          {step === 5 && (
            <motion.div className="step-content" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
              <h3 className="vibe-step-title">What is your budget tier? <small className="price-hint">(per person/day)</small></h3>
              <div className="budget-selection-grid">
                <button className={`budget-card ${preferences.budget === 'budget' ? 'active' : ''}`} onClick={() => updatePref('budget', 'budget')}>
                  <div className="budget-card-icon"><Coins size={24} color="#fbbf24"/></div>
                  <div className="budget-card-info">
                    <span className="budget-name">Budget</span>
                    <span className="budget-price">Rs. 5k - 10k</span>
                    <span className="budget-include">Hostels, Local Transport</span>
                  </div>
                </button>

                <button className={`budget-card ${preferences.budget === 'standard' ? 'active' : ''}`} onClick={() => updatePref('budget', 'standard')}>
                  <div className="budget-card-icon"><Banknote size={24} color="#4ade80"/></div>
                  <div className="budget-card-info">
                    <span className="budget-name">Standard</span>
                    <span className="budget-price">Rs. 10k - 25k</span>
                    <span className="budget-include">3-Star Hotels, AC Cars</span>
                  </div>
                </button>

                <button className={`budget-card ${preferences.budget === 'luxury' ? 'active' : ''}`} onClick={() => updatePref('budget', 'luxury')}>
                  <div className="budget-card-icon"><Gem size={24} color="#60a5fa"/></div>
                  <div className="budget-card-info">
                    <span className="budget-name">Luxury</span>
                    <span className="budget-price">Rs. 25k+</span>
                    <span className="budget-include">Resorts, Private VIP Tours</span>
                  </div>
                </button>
              </div>

              <h3 className="vibe-step-title mt-6">Any specific places you must visit? (Optional)</h3>
              <div className="input-group">
                <Star className="input-icon" size={20} color="#facc15" />
                <input 
                  type="text" 
                  value={preferences.mustVisitPlaces}
                  onChange={(e) => updatePref('mustVisitPlaces', e.target.value)}
                  placeholder="E.g. Nine Arch Bridge, Sigiriya..."
                  className="vibe-text-input"
                />
              </div>

              <div className="actions mt-6">
                <button className="secondary-btn" onClick={() => setStep(4)}>Back</button>
                <button className="generate-btn" onClick={handleSubmit} disabled={!preferences.budget}>✨ Generate Itinerary</button>
              </div>
            </motion.div>
          )}


        </div>
      </motion.div>
      </div>

      {/* Popular Sri Lankan Route Chips (Always 100% Visible) */}
      <div className="vibe-bottom-routes" aria-hidden="true">
        <div className="vibe-route-chip">
          <MapPin size={13} /> Colombo → Galle · 125 km
        </div>
        <div className="vibe-route-chip">
          <Sparkles size={13} /> Kandy → Ella · Scenic Tea Route
        </div>
        <div className="vibe-route-chip">
          <Compass size={13} /> Sigiriya · Cultural Triangle
        </div>
        <div className="vibe-route-chip">
          <Coffee size={13} /> Mirissa · Sunset Dining
        </div>
      </div>
    </div>
  );
};

export default VibeCheckModal;
