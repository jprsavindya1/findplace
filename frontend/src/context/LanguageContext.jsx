import { createContext, useContext, useState, useEffect } from "react";

const translations = {
  en: {
    // Navbar
    explore: "Explore",
    stays: "Stays",
    dining: "Dining",
    bookings: "Bookings",
    saved: "Saved",
    smartPlanner: "Smart Planner",
    aiPlan: "AI Plan",
    login: "Log in",
    signup: "Sign up",
    profileSettings: "Profile Settings",
    myBookings: "My Bookings",
    savedPlaces: "Saved Places",
    logout: "Logout",
    ownerDashboard: "Owner Dashboard",
    adminDashboard: "Admin Dashboard",

    // Home / CustomerDashboard
    heroEyebrow: "CEYLON TROPICAL MODERNISM",
    heroTitlePre: "Experience the",
    heroTitleItalic: "Soul",
    heroTitlePost: "of Sri Lanka.",
    heroSubtitle:
      "Discover architectural villas, misty hill-country bungalows, and oceanfront dining tables across the pearl of the Indian Ocean.",
    searchAi: "AI Trip",
    exploreBtn: "Explore",
    planBtn: "Plan",
    choosePortalEyebrow: "SIGNATURE HOSPITALITY",
    choosePortalPre: "Choose Your",
    choosePortalItalic: "Portal",
    choosePortalSub:
      "Walk through rooms in 360° VR or select your exact oceanfront table on a live 2D floor plan",
    staysCollection: "STAYS COLLECTION",
    staysHeadingPre: "Find Your Perfect",
    staysHeadingItalic: "Sanctuary",
    staysDesc: "Bawa-inspired villas, tea-country bungalows & beachfront suites",
    bookStay: "Book a Stay",
    instantConfirm: "Instant confirmation",
    diningCollection: "DINING COLLECTION",
    diningHeadingPre: "Savor Culinary",
    diningHeadingItalic: "Wonders",
    diningDesc: "Oceanfront pavilions, spice-infused menus & live table selection",
    reserveTable: "Reserve a Table",
    pickTable: "Pick your exact table",
    aiPlannerTitle: "FindPlace AI Smart Planner",
    aiPlannerSub:
      "Weave Sri Lanka's finest stays & spice-rich dining into a custom day-by-day route in seconds",
    craftJourney: "Craft My Journey",

    // Auth
    loginEyebrow: "SIGNATURE SRI LANKA",
    loginHeadlinePre: "Return to Your",
    loginHeadlineItalic: "Sanctuary",
    loginLead:
      "Curated villas, 360° room tours, and oceanfront dining tables across the island.",
    welcomePre: "Welcome",
    welcomeItalic: "Back",
    loginSub: "Sign in to manage bookings, tables & saved stays",
    customer: "Customer",
    owner: "Owner",
    emailLabel: "Email Address",
    passwordLabel: "Password",
    forgotPassword: "Forgot password?",
    signInCustomer: "Sign in as Customer",
    signInOwner: "Sign in as Owner",
    orContinue: "or continue with",
    googleContinue: "Continue with Google",
    newToFindplace: "New to FindPlace?",
    createAccount: "Create Account",
    regEyebrow: "JOIN FINDPLACE",
    regHeadlinePre: "Begin Your Ceylon",
    regHeadlineItalic: "Journey",
    regLead:
      "Book verified island stays in 360° VR or reserve oceanfront dining tables in seconds.",
    getStartedPre: "Get",
    getStartedItalic: "Started",
    regSub: "Create your free FindPlace account in under a minute",
    fullName: "Full Name",
    phoneNumber: "Phone Number",
    alreadyAccount: "Already have an account?",
    signInLink: "Sign In",

    // Bookings & Favorites
    bookingsEyebrow: "RESERVATION LEDGER",
    myBookingsPre: "My",
    myBookingsItalic: "Bookings",
    myBookingsSub: "Manage your stays and dining reservations in one place.",
    savedEyebrow: "SAVED COLLECTION",
    myFavoritesPre: "My",
    myFavoritesItalic: "Favorites",
    myFavoritesSub: "Stays and dining experiences you've saved across Sri Lanka",

    // Search & Dining
    staysHeroBadge: "CEYLON STAYS COLLECTION",
    staysHeroPre: "Find Your Perfect Stay",
    staysHeroItalic: "in Sri Lanka",
    staysHeroSub:
      "Architectural villas, boutique resorts & coastal sanctuaries with 360° room previews.",
    diningHeroBadge: "CEYLON DINING COLLECTION",
    diningHeroPre: "Savor Sri Lanka's",
    diningHeroItalic: "Finest Tables",
    diningHeroSub:
      "Oceanfront pavilions, spice-infused tasting menus & live 2D floor plan reservations.",
  },

  si: {
    // Navbar
    explore: "ගවේෂණය",
    stays: "නවාතැන්",
    dining: "භෝජන",
    bookings: "වෙන්කිරීම්",
    saved: "සුරැකි",
    smartPlanner: "Smart සැලසුම්",
    aiPlan: "AI සැලසුම",
    login: "පිවිසෙන්න",
    signup: "ලියාපදිංචි වන්න",
    profileSettings: "ගිණුම් සැකසුම්",
    myBookings: "මගේ වෙන්කිරීම්",
    savedPlaces: "සුරැකි ස්ථාන",
    logout: "පිටවන්න",
    ownerDashboard: "හිමිකරු පුවරුව",
    adminDashboard: "පරිපාලක පුවරුව",

    // Home / CustomerDashboard
    heroEyebrow: "ශ්‍රී ලංකාවේ සුවිශේෂී ආගන්තුක සත්කාර",
    heroTitlePre: "ශ්‍රී ලංකාවේ",
    heroTitleItalic: "සුන්දරත්වය",
    heroTitlePost: "අත්විඳින්න.",
    heroSubtitle:
      "දිවයින පුරා ඇති සුඛෝපභෝගී විලා, කඳුකර බංගලා සහ මුහුදු වෙරළ අසල අවන්හල් පහසුවෙන් සොයා වෙන්කරවා ගන්න.",
    searchAi: "AI සංචාර",
    exploreBtn: "සොයන්න",
    planBtn: "සැලසුම්",
    choosePortalEyebrow: "විශේෂිත සේවාවන්",
    choosePortalPre: "ඔබේ අත්දැකීම",
    choosePortalItalic: "තෝරන්න",
    choosePortalSub:
      "360° VR හරහා කාමර නරඹන්න නැතිනම් 2D Floor Plan එකෙන් ඔබේ කැමතිම මේසය වෙන්කරගන්න",
    staysCollection: "නවාතැන් එකතුව",
    staysHeadingPre: "ඔබේ සිහින",
    staysHeadingItalic: "නවාතැන",
    staysDesc: "Bawa-ආභාෂය ලත් විලා, කඳුකර බංගලා සහ වෙරළබඩ නිකේතන",
    bookStay: "නවාතැන් වෙන්කරන්න",
    instantConfirm: "ක්ෂණික තහවුරු කිරීම",
    diningCollection: "භෝජන එකතුව",
    diningHeadingPre: "රසවත් ආහාර",
    diningHeadingItalic: "අත්දැකීම්",
    diningDesc: "මුහුදු තීරයේ අවන්හල්, සුවිශේෂී මෙනු සහ සජීවී මේස වෙන්කිරීම්",
    reserveTable: "මේසයක් වෙන්කරන්න",
    pickTable: "කැමති මේසය තෝරන්න",
    aiPlannerTitle: "FindPlace AI Smart සැලසුම්කරු",
    aiPlannerSub:
      "තත්පර කිහිපයකින් ශ්‍රී ලංකාවේ හොඳම නවාතැන් සහ අවන්හල් එක්ක ඔබේ සංචාරය සැලසුම් කරන්න",
    craftJourney: "සංචාරය සැලසුම් කරන්න",

    // Auth
    loginEyebrow: "ශ්‍රී ලංකාවේ ප්‍රමුඛතම වේදිකාව",
    loginHeadlinePre: "ඔබේ සුන්දර",
    loginHeadlineItalic: "නවාතැනට",
    loginLead:
      "දිවයින පුරා ඇති සුවිශේෂී විලා, 360° කාමර දසුන් සහ වෙරළබඩ අවන්හල්.",
    welcomePre: "සාදරයෙන්",
    welcomeItalic: "පිළිගනිමු",
    loginSub: "ඔබේ වෙන්කිරීම් සහ සුරැකි ස්ථාන බැලීමට පිවිසෙන්න",
    customer: "පාරිභෝගික",
    owner: "හිමිකරු",
    emailLabel: "විද්‍යුත් තැපැල් ලිපිනය",
    passwordLabel: "මුරපදය",
    forgotPassword: "මුරපදය අමතකද?",
    signInCustomer: "පාරිභෝගික ලෙස පිවිසෙන්න",
    signInOwner: "හිමිකරු ලෙස පිවිසෙන්න",
    orContinue: "නැතිනම් ඉදිරියට යන්න",
    googleContinue: "Google සමඟ පිවිසෙන්න",
    newToFindplace: "FindPlace හි නවකයෙක්ද?",
    createAccount: "ගිණුමක් සාදන්න",
    regEyebrow: "FINDPLACE හා එක්වන්න",
    regHeadlinePre: "ඔබේ ලංකා",
    regHeadlineItalic: "සංචාරය",
    regLead:
      "360° VR හරහා නවාතැන් හෝ මුහුදු වෙරළේ මේස තත්පර කිහිපයකින් වෙන්කරවා ගන්න.",
    getStartedPre: "ආරම්භ",
    getStartedItalic: "කරන්න",
    regSub: "මිනිත්තුවකට අඩු කාලයකින් නොමිලේ ගිණුමක් සාදන්න",
    fullName: "සම්පූර්ණ නම",
    phoneNumber: "දුරකථන අංකය",
    alreadyAccount: "දැනටමත් ගිණුමක් තිබේද?",
    signInLink: "පිවිසෙන්න",

    // Bookings & Favorites
    bookingsEyebrow: "වෙන්කිරීම් සටහන",
    myBookingsPre: "මගේ",
    myBookingsItalic: "වෙන්කිරීම්",
    myBookingsSub: "ඔබේ නවාතැන් සහ අවන්හල් වෙන්කිරීම් එකම තැනකින් කළමනාකරණය කරන්න.",
    savedEyebrow: "සුරැකි එකතුව",
    myFavoritesPre: "මගේ",
    myFavoritesItalic: "ප්‍රියතමයන්",
    myFavoritesSub: "ඔබ සුරැකි ශ්‍රී ලංකාවේ නවාතැන් සහ අවන්හල්",

    // Search & Dining
    staysHeroBadge: "නවාතැන් එකතුව",
    staysHeroPre: "ශ්‍රී ලංකාවේ හොඳම",
    staysHeroItalic: "නවාතැන සොයන්න",
    staysHeroSub: "360° කාමර දසුන් සහිත සුඛෝපභෝගී විලා සහ හෝටල්.",
    diningHeroBadge: "භෝජන එකතුව",
    diningHeroPre: "ශ්‍රී ලංකාවේ විශිෂ්ටතම",
    diningHeroItalic: "අවන්හල් අත්විඳින්න",
    diningHeroSub: "මුහුදුබඩ අවන්හල් සහ සජීවී 2D මේස වෙන්කිරීම්.",
  },

  ta: {
    // Navbar
    explore: "ஆராய்க",
    stays: "தங்குமிடங்கள்",
    dining: "உணவகங்கள்",
    bookings: "முன்பதிவுகள்",
    saved: "சேமித்தவை",
    smartPlanner: "AI திட்டம்",
    aiPlan: "AI திட்டம்",
    login: "உள்நுழைக",
    signup: "பதிவு செய்க",
    profileSettings: "சுயவிவர அமைப்புகள்",
    myBookings: "என் முன்பதிவுகள்",
    savedPlaces: "சேமித்த இடங்கள்",
    logout: "வெளியேறு",
    ownerDashboard: "உரிமையாளர் பலகை",
    adminDashboard: "நிர்வாகப் பலகை",

    // Home / CustomerDashboard
    heroEyebrow: "இலங்கையின் தனித்துவ விருந்தோம்பல்",
    heroTitlePre: "இலங்கையின்",
    heroTitleItalic: "ஆன்மாவை",
    heroTitlePost: "அனுபவிக்கவும்.",
    heroSubtitle:
      "தீவு முழுவதும் உள்ள ஆடம்பர வில்லாக்கள், மலைநாட்டு பங்களாக்கள் மற்றும் கடற்கரை உணவகங்களைக் கண்டறியுங்கள்.",
    searchAi: "AI பயணம்",
    exploreBtn: "தேடுக",
    planBtn: "திட்டமிடு",
    choosePortalEyebrow: "சிறப்பு சேவைகள்",
    choosePortalPre: "உங்கள் அனுபவத்தைத்",
    choosePortalItalic: "தேர்ந்தெடுக்கவும்",
    choosePortalSub:
      "360° VR மூலம் அறைகளைப் பாருங்கள் அல்லது 2D வரைபடத்தில் உங்கள் மேசையை முன்பதிவு செய்யுங்கள்",
    staysCollection: "தங்குமிடத் தொகுப்பு",
    staysHeadingPre: "உங்கள் கனவு",
    staysHeadingItalic: "இல்லம்",
    staysDesc: "பாவா பாணி வில்லாக்கள், தேயிலைத் தோட்ட பங்களாக்கள் & கடற்கரை விடுதிகள்",
    bookStay: "அறை முன்பதிவு",
    instantConfirm: "உடனடி உறுதிப்படுத்தல்",
    diningCollection: "உணவகத் தொகுப்பு",
    diningHeadingPre: "சுவையான உணவு",
    diningHeadingItalic: "அனுபவங்கள்",
    diningDesc: "கடற்கரை உணவகங்கள், சிறப்பு உணவுகள் & நேரடி மேசை முன்பதிவு",
    reserveTable: "மேசை முன்பதிவு",
    pickTable: "விரும்பிய மேசையைத் தேர்ந்தெடுக்கவும்",
    aiPlannerTitle: "FindPlace AI பயணத் திட்டமிடுபவர்",
    aiPlannerSub:
      "சில நொடிகளில் இலங்கையின் சிறந்த தங்குமிடங்கள் மற்றும் உணவகங்களுடன் உங்கள் பயணத்தைத் திட்டமிடுங்கள்",
    craftJourney: "பயணத்தைத் திட்டமிடுங்கள்",

    // Auth
    loginEyebrow: "இலங்கையின் முன்னணி தளம்",
    loginHeadlinePre: "உங்கள் இல்லத்திற்கு",
    loginHeadlineItalic: "திரும்புக",
    loginLead:
      "தீவு முழுவதும் உள்ள சிறந்த வில்லாக்கள், 360° அறை காட்சிகள் மற்றும் கடற்கரை உணவகங்கள்.",
    welcomePre: "மீண்டும்",
    welcomeItalic: "வருக",
    loginSub: "உங்கள் முன்பதிவுகள் மற்றும் சேமித்த இடங்களை நிர்வகிக்க உள்நுழையவும்",
    customer: "வாடிக்கையாளர்",
    owner: "உரிமையாளர்",
    emailLabel: "மின்னஞ்சல் முகவரி",
    passwordLabel: "கடவுச்சொல்",
    forgotPassword: "கடவுச்சொல் மறந்ததா?",
    signInCustomer: "வாடிக்கையாளராக உள்நுழைக",
    signInOwner: "உரிமையாளராக உள்நுழைக",
    orContinue: "அல்லது தொடரவும்",
    googleContinue: "Google மூலம் தொடரவும்",
    newToFindplace: "FindPlace-க்கு புதியவரா?",
    createAccount: "கணக்கை உருவாக்குக",
    regEyebrow: "FINDPLACE-இல் இணையுங்கள்",
    regHeadlinePre: "உங்கள் இலங்கைப்",
    regHeadlineItalic: "பயணத்தைத் தொடங்குங்கள்",
    regLead:
      "360° VR மூலம் தங்குமிடங்கள் அல்லது கடற்கரை மேசைகளை நொடிகளில் முன்பதிவு செய்யுங்கள்.",
    getStartedPre: "தொடங்கு",
    getStartedItalic: "வோம்",
    regSub: "ஒரு நிமிடத்திற்குள் உங்கள் இலவச கணக்கை உருவாக்குங்கள்",
    fullName: "முழுப் பெயர்",
    phoneNumber: "தொலைபேசி எண்",
    alreadyAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
    signInLink: "உள்நுழைக",

    // Bookings & Favorites
    bookingsEyebrow: "முன்பதிவு விவரம்",
    myBookingsPre: "என்",
    myBookingsItalic: "முன்பதிவுகள்",
    myBookingsSub: "உங்கள் தங்குமிட மற்றும் உணவக முன்பதிவுகளை ஒரே இடத்தில் நிர்வகிக்கவும்.",
    savedEyebrow: "சேமித்த தொகுப்பு",
    myFavoritesPre: "என்",
    myFavoritesItalic: "விருப்பங்கள்",
    myFavoritesSub: "இலங்கை முழுவதும் நீங்கள் சேமித்த தங்குமிடங்கள் மற்றும் உணவகங்கள்",

    // Search & Dining
    staysHeroBadge: "தங்குமிடத் தொகுப்பு",
    staysHeroPre: "இலங்கையில் சிறந்த",
    staysHeroItalic: "தங்குமிடத்தைக் கண்டறியுங்கள்",
    staysHeroSub: "360° அறை காட்சிகளுடன் கூடிய வில்லாக்கள் மற்றும் விடுதிகள்.",
    diningHeroBadge: "உணவகத் தொகுப்பு",
    diningHeroPre: "இலங்கையின் சிறந்த",
    diningHeroItalic: "உணவகங்களை சுவையுங்கள்",
    diningHeroSub: "கடற்கரை உணவகங்கள் மற்றும் நேரடி 2D மேசை முன்பதிவுகள்.",
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("findplace_lang") || "en";
  });

  useEffect(() => {
    localStorage.setItem("findplace_lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key) => {
    return translations[lang]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "en",
      setLang: () => {},
      t: (key) => translations.en[key] || key,
    };
  }
  return ctx;
}
