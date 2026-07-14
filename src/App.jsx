import React, { useState, useEffect } from "react";
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useNavigate, 
  useParams, 
  useLocation 
} from "react-router-dom";
import axios from "axios";
import { 
  Award, CheckCircle, Calendar, User, School, BookOpen, 
  ShieldAlert, ShieldCheck, MapPin, Clock, UserCheck, Briefcase,
  Search, Shield, Sun, Moon, ArrowRight, FileText, Info
} from "lucide-react";
import logo from "./assets/logo.png";
import authentixLogo from "./assets/authentix_icon.png";

// Setup API URL pointing to the IMS-Final backend
const API_BASE_URL = "http://localhost:5000";

// Shared InfoRow component for unified neumorphic layout
const InfoRow = ({ icon: Icon, label, value, darkMode }) => (
  <div 
    className="info-card-item p-3 mb-2 rounded-4 d-flex align-items-center"
    style={{ 
      backgroundColor: darkMode ? "#111826" : "#ffffff",
      border: darkMode ? "1px solid rgba(255, 255, 255, 0.05)" : "1px solid #e2e8f0",
    }}
  >
    <div 
      className="p-2 rounded-3 me-3 d-flex align-items-center justify-content-center"
      style={{ 
        backgroundColor: darkMode ? "rgba(56, 189, 248, 0.08)" : "rgba(16, 185, 129, 0.08)",
        color: darkMode ? "#38bdf8" : "#10b981",
        width: "36px",
        height: "36px",
        flexShrink: 0
      }}
    >
      <Icon size={16} />
    </div>
    <div style={{ minWidth: 0, flexGrow: 1 }}>
      <small 
        className="d-block text-uppercase fw-bold tracking-wider" 
        style={{ 
          fontSize: "0.62rem", 
          letterSpacing: "0.5px",
          color: darkMode ? "rgba(255, 255, 255, 0.4)" : "#64748b",
          marginBottom: "1px"
        }}
      >
        {label}
      </small>
      <span 
        className="fw-semibold text-truncate d-block" 
        style={{ 
          fontSize: "0.9rem",
          color: darkMode ? "#f8fafc" : "#1e293b"
        }}
      >
        {value || "N/A"}
      </span>
    </div>
  </div>
);

// Navigation Bar Component
const Navigation = ({ darkMode, toggleDarkMode }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <header className="glass-header py-3 px-4 d-flex justify-content-between align-items-center" style={{
      backgroundColor: darkMode ? "rgba(22, 30, 49, 0.85)" : "rgba(255, 255, 255, 0.92)",
    }}>
      <div className="d-flex align-items-center gap-2">
        <img 
          src={authentixLogo} 
          alt="Authentix Logo" 
          style={{ 
            height: "32px", 
            borderRadius: "8px"
          }} 
        />
        <span className="fw-bold tracking-wide" style={{ fontSize: "1.2rem", color: darkMode ? "#38bdf8" : "#10b981" }}>
          Authentix
        </span>
      </div>
      <nav className="d-flex align-items-center gap-2">
        <Link to="/" className={`text-decoration-none nav-btn-pill nav-btn-pill-home ${isActive('/') ? 'active' : ''}`}>
          Home
        </Link>
        <Link to="/search-certificates" className={`text-decoration-none nav-btn-pill ${isActive('/search-certificates') ? 'active' : ''}`}>
          Verify Certificate
        </Link>
        <Link to="/search-letters" className={`text-decoration-none nav-btn-pill ${isActive('/search-letters') ? 'active' : ''}`}>
          Verify Certificate Letter
        </Link>
        <button 
          onClick={toggleDarkMode} 
          className="theme-toggle-btn ms-2"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  );
};


// Home/Landing Component
const Home = () => {
  return (
    <div className="container py-5 text-center flex-grow-1 d-flex flex-column justify-content-center align-items-center">
      <div className="mb-4 logo-glow-container">
        <img src={authentixLogo} alt="Authentix Logo" style={{ width: "64px", height: "64px", borderRadius: "16px" }} />
      </div>
      <h1 className="fw-extrabold mb-3" style={{ fontSize: "3rem", color: "var(--text-primary)" }}>
        SLT Trainee Credentials Verification Registry
      </h1>
      <p className="mx-auto mb-5 text-muted" style={{ maxWidth: "600px", fontSize: "1.1rem" }}>
        Welcome to Authentix. Quickly verify the legitimacy of official training completion certificates 
        and certificate letters issued by Sri Lanka Telecom PLC.
      </p>
      
      <div className="d-flex gap-3 justify-content-center flex-wrap w-100" style={{ maxWidth: "600px" }}>
        <Link to="/search-certificates" className="flex-fill text-decoration-none">
          <div className="premium-card p-4 text-center h-100 d-flex flex-column align-items-center justify-content-center">
            <Award size={36} className="mb-2" style={{ color: "var(--accent)" }} />
            <h5 className="fw-bold mb-2">Verify Certificate</h5>
            <span className="small text-muted">Search using Certificate Number</span>
          </div>
        </Link>
        <Link to="/search-letters" className="flex-fill text-decoration-none">
          <div className="premium-card p-4 text-center h-100 d-flex flex-column align-items-center justify-content-center">
            <FileText size={36} className="mb-2" style={{ color: "var(--accent)" }} />
            <h5 className="fw-bold mb-2">Verify Certificate Letter</h5>
            <span className="small text-muted">Search using Reference Number</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

// Rate Limit Warning Sub-component
const RateLimitWarning = ({ error, secondsLeft, darkMode }) => {
  return (
    <div className="text-center py-4 px-3">
      <div className="mx-auto mb-4 d-flex align-items-center justify-content-center" style={{
        width: "68px",
        height: "68px",
        borderRadius: "50%",
        backgroundColor: darkMode ? "rgba(245, 158, 11, 0.12)" : "rgba(245, 158, 11, 0.06)",
        color: "#f59e0b",
        border: "1px solid rgba(245, 158, 11, 0.3)",
        animation: "rate-limit-pulse 2s infinite ease-in-out"
      }}>
        <div style={{ animation: "clock-spin 15s infinite linear" }} className="d-flex align-items-center justify-content-center">
          <Clock size={32} />
        </div>
      </div>
      <h3 className="fw-extrabold mb-3" style={{ fontSize: "1.4rem", color: darkMode ? "#f8fafc" : "#1e293b" }}>Too Many Requests</h3>
      <p className="mx-auto mb-4" style={{ maxWidth: "480px", color: darkMode ? "rgba(255, 255, 255, 0.7)" : "#475569" }}>{error}</p>
      {secondsLeft !== null && (
        <div className="mb-4">
          <span className="d-inline-block px-3 py-1.5 rounded-3 fw-bold font-monospace" style={{
            fontSize: "1.1rem",
            backgroundColor: darkMode ? "rgba(245, 158, 11, 0.1)" : "#fffbeb",
            color: "#f59e0b",
            border: "1px solid rgba(245, 158, 11, 0.2)"
          }}>
            {secondsLeft > 0 ? (
              `Retry in: ${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}`
            ) : (
              "Ready to retry"
            )}
          </span>
        </div>
      )}
      <button 
        onClick={() => window.location.reload()} 
        className="btn rounded-pill px-4"
        style={{
          border: darkMode ? "1px solid rgba(255, 255, 255, 0.25)" : "1px solid #cbd5e1",
          color: darkMode ? "#f8fafc" : "#1e293b",
          backgroundColor: "transparent"
        }}
      >
        Try Again
      </button>
    </div>
  );
};


// Generic Search Page (Certificates)
const SearchCertificates = ({ darkMode }) => {
  const [certNo, setCertNo] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(null);

  useEffect(() => {
    if (error && (isRateLimited || error.toLowerCase().includes("too many") || error.toLowerCase().includes("rate limit"))) {
      let seconds = 60;
      const secondsMatch = error.match(/(\d+)\s+seconds/i);
      const minutesMatch = error.match(/(\d+)\s+minutes/i);
      if (secondsMatch) seconds = parseInt(secondsMatch[1], 10);
      else if (minutesMatch) seconds = parseInt(minutesMatch[1], 10) * 60;
      setSecondsLeft(seconds);
    } else {
      setSecondsLeft(null);
    }
  }, [error, isRateLimited]);

  useEffect(() => {
    if (secondsLeft === null || secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft(prev => prev <= 1 ? 0 : prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!certNo.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setIsRateLimited(false);

    try {
      // Call the new token-less public search endpoint
      const response = await axios.get(`${API_BASE_URL}/api/certificates/verify/public/search?certNo=${encodeURIComponent(certNo.trim())}`);
      if (response.data && response.data.verified) {
        setResult(response.data.data);
      } else {
        setError("No completed certificate found matching this Certificate Number.");
      }
    } catch (err) {
      console.error(err);
      if (err.response?.status === 429) {
        setIsRateLimited(true);
        setError(err.response?.data?.message || "Too many requests. Please try again later.");
      } else {
        setError(err.response?.data?.message || "No completed certificate found matching this Certificate Number.");
      }
    } finally {
      setLoading(false);
    }
  };


  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  return (
    <div className="container py-5 flex-grow-1" style={{ maxWidth: "800px" }}>
      <div className="premium-card p-4 p-md-5 mb-5">
        <h2 className="fw-bold mb-4 d-flex align-items-center justify-content-center gap-2">
          <Award style={{ color: "var(--accent)" }} /> Verify Certificate Status
        </h2>

        <form onSubmit={handleSearch} className="mb-0">
          <div className="search-pill-container">
            <Search size={20} className="text-muted me-2" style={{ flexShrink: 0 }} />
            <input 
              type="text" 
              className="search-pill-input" 
              placeholder="Enter Certificate Number (e.g. CERT-2026-00001)"
              value={certNo}
              onChange={(e) => setCertNo(e.target.value)}
            />
            <button type="submit" className="search-pill-button" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </form>

        {error && (
          isRateLimited || secondsLeft > 0 ? (
            <div className="mt-4">
              <RateLimitWarning error={error} secondsLeft={secondsLeft} darkMode={darkMode} />
            </div>
          ) : (
            <div className="alert alert-danger d-flex align-items-center gap-2 mt-4 mb-0" role="alert">
              <ShieldAlert size={18} /> {error}
            </div>
          )
        )}
      </div>

      {result && (
        <div 
          className={`d-flex align-items-center py-4 ${
            darkMode ? "text-white" : "text-dark"
          } position-relative fade-in-up`}
          style={{
            background: "transparent",
            overflow: "hidden"
          }}
        >
          {/* GPU-Accelerated Pure CSS Hover Effects */}
          <style>{`
            .fade-in-up {
              animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            @keyframes fadeInUp {
              from {
                opacity: 0;
                transform: translateY(25px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
            .info-card-item {
              transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, background-color 0.2s ease;
              will-change: transform;
            }
            .info-card-item:hover {
              transform: translateY(-2px);
              background-color: ${darkMode ? '#172033' : '#ffffff'} !important;
              border-color: ${darkMode ? 'rgba(56, 189, 248, 0.5)' : '#10b981'} !important;
            }
            .verified-circle-anim {
              animation: circle-pulse 2s infinite ease-in-out;
            }
            .verified-icon-anim {
              animation: check-pop 8s infinite ease-in-out;
              transform-origin: center;
            }
            @keyframes check-pop {
              0% { transform: scale(1); }
              3% { transform: scale(1.2); }
              6% { transform: scale(1); }
              100% { transform: scale(1); }
            }
            @keyframes circle-pulse {
              0% { box-shadow: 0 0 0 0 ${darkMode ? 'rgba(16, 185, 129, 0.45)' : 'rgba(16, 185, 129, 0.25)'}; }
              70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
              100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
            }
          `}</style>

          <div className="w-100" style={{ zIndex: 2 }}>
            {/* SLT Branding Header */}
            <div className="text-center mb-4">
              <img src={logo} alt="SLT Logo" style={{ height: "32px", marginBottom: "8px" }} />
              <div 
                className="fw-bold text-uppercase"
                style={{
                  fontSize: "0.85rem",
                  color: darkMode ? "#f8fafc" : "#1e293b",
                  letterSpacing: "2.5px"
                }}
              >
                Sri Lanka Telecom
              </div>
              {/* Decorative subtle accent bar */}
              <div 
                className="mx-auto mt-2" 
                style={{ 
                  width: "24px", 
                  height: "3px", 
                  borderRadius: "1.5px",
                  background: darkMode ? "#38bdf8" : "#10b981"
                }}
              />
            </div>

            <div 
              className="card mx-auto border-0" 
              style={{ 
                maxWidth: "680px", 
                width: "100%",
                borderRadius: "28px",
                backgroundColor: "var(--bg-card)",
                boxShadow: darkMode 
                  ? "12px 12px 24px #04060a, -12px -12px 24px #121828" 
                  : "12px 12px 24px #cbd5e1, -12px -12px 24px #ffffff",
                overflow: "hidden"
              }}
            >
              <div className="card-body p-4 p-md-5">
                {/* Success Verification Badge */}
                <div className="text-center mb-4">
                  <div 
                    className="mx-auto mb-3 d-flex align-items-center justify-content-center verified-circle-anim" 
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      backgroundColor: darkMode ? "rgba(16, 185, 129, 0.15)" : "rgba(16, 185, 129, 0.08)",
                      color: darkMode ? "#34d399" : "#10b981",
                      border: darkMode ? "1px solid rgba(16, 185, 129, 0.3)" : "1px solid rgba(16, 185, 129, 0.2)"
                    }}
                  >
                    <div className="verified-icon-anim d-flex align-items-center justify-content-center">
                      <ShieldCheck size={28} />
                    </div>
                  </div>
                  
                  {/* Clean soft-colored Verified Badge without Bootstrap background overrides */}
                  <span 
                    className="d-inline-block px-3 py-1.5 rounded-pill fw-semibold text-uppercase tracking-wider mb-2" 
                    style={{ 
                      fontSize: "0.65rem", 
                      letterSpacing: "0.8px",
                      backgroundColor: darkMode ? "rgba(16, 185, 129, 0.15)" : "#e6f4ea",
                      color: darkMode ? "#34d399" : "#137333",
                      border: darkMode ? "1px solid rgba(16, 185, 129, 0.25)" : "1px solid #a8dab5"
                    }}
                  >
                    ✓ Verified Credential
                  </span>
                  
                  <h3 
                    className="fw-bold mt-1 mb-2" 
                    style={{ 
                      color: darkMode ? "#f8fafc" : "#1e293b",
                      fontSize: "1.5rem",
                      letterSpacing: "-0.3px"
                    }}
                  >
                    Credentials Authenticated
                  </h3>
                  <p className="small mb-0" style={{ color: darkMode ? "#64748b" : "#475569", fontSize: "0.85rem" }}>
                    This trainee certificate is registered and officially approved.
                  </p>
                </div>

                {/* Details Section */}
                <div 
                  className="p-4 rounded-4"
                  style={{
                    backgroundColor: darkMode ? "#0b0f19" : "#f1f5f9",
                    border: darkMode ? "1px solid rgba(255, 255, 255, 0.03)" : "1px solid #e2e8f0"
                  }}
                >
                  <div className="row g-3">
                    <div className="col-md-6 pe-md-3">
                      {result.officialCertificateNo && result.officialCertificateNo !== "N/A" && result.officialCertificateNo !== result.certificateNo ? (
                        <>
                          <InfoRow icon={FileText} label="Certificate Serial Number" value={result.officialCertificateNo} darkMode={darkMode} />
                          <InfoRow icon={Award} label="Verification Reference ID" value={result.certificateNo} darkMode={darkMode} />
                        </>
                      ) : (
                        <InfoRow icon={Award} label="Certificate Number" value={result.certificateNo} darkMode={darkMode} />
                      )}
                      <InfoRow icon={User} label="Trainee Name" value={result.name} darkMode={darkMode} />
                      <InfoRow icon={BookOpen} label="Degree / Course" value={result.degreeName} darkMode={darkMode} />
                      <InfoRow icon={School} label="Institution" value={result.institute} darkMode={darkMode} />
                      <InfoRow icon={Clock} label="Date Issued" value={formatDate(result.awardedDate)} darkMode={darkMode} />
                    </div>
                    <div className="col-md-6 ps-md-3">
                      <InfoRow icon={UserCheck} label="Assigned Supervisor" value={result.assignedSupervisorName} darkMode={darkMode} />
                      <InfoRow icon={Briefcase} label="Organization" value={result.organizationName} darkMode={darkMode} />
                      <InfoRow icon={MapPin} label="Cost Center / Dept." value={result.sectionUnit} darkMode={darkMode} />
                      <InfoRow icon={Calendar} label="Training Period" value={`From ${formatDate(result.periodFrom)} to ${formatDate(result.periodTo)}`} darkMode={darkMode} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Generic Search Page (Letters)
const SearchLetters = ({ darkMode }) => {
  const [letterNo, setLetterNo] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(null);

  useEffect(() => {
    if (error && (isRateLimited || error.toLowerCase().includes("too many") || error.toLowerCase().includes("rate limit"))) {
      let seconds = 60;
      const secondsMatch = error.match(/(\d+)\s+seconds/i);
      const minutesMatch = error.match(/(\d+)\s+minutes/i);
      if (secondsMatch) seconds = parseInt(secondsMatch[1], 10);
      else if (minutesMatch) seconds = parseInt(minutesMatch[1], 10) * 60;
      setSecondsLeft(seconds);
    } else {
      setSecondsLeft(null);
    }
  }, [error, isRateLimited]);

  useEffect(() => {
    if (secondsLeft === null || secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft(prev => prev <= 1 ? 0 : prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!letterNo.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setIsRateLimited(false);

    try {
      // Find matching letter record from all letters on IMS backend
      const response = await axios.get(`${API_BASE_URL}/api/certificate-letters`);
      const matched = (response.data || []).find(l => l.certificateNo?.toLowerCase() === letterNo.trim().toLowerCase());
      
      if (matched) {
        // Fetch full verified details just like the QR code verification page
        const detailsResponse = await axios.get(
          `${API_BASE_URL}/api/certificate-letters/verify/public/${matched.verificationUUID}?sig=${matched.verificationSignature}`
        );
        setResult(detailsResponse.data.data);
      } else {
        setError("No completed letter found matching this Reference Number.");
      }
    } catch (err) {
      console.error(err);
      if (err.response?.status === 429) {
        setIsRateLimited(true);
      }
      setError(err.response?.data?.message || "Failed to contact database. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  return (
    <div className="container py-5 flex-grow-1" style={{ maxWidth: "800px" }}>
      <div className="premium-card p-4 p-md-5 mb-5">
        <h2 className="fw-bold mb-4 d-flex align-items-center justify-content-center gap-2">
          <FileText style={{ color: "var(--accent)" }} /> Verify Certificate Letter Status
        </h2>

        <form onSubmit={handleSearch} className="mb-0">
          <div className="search-pill-container">
            <Search size={20} className="text-muted me-2" style={{ flexShrink: 0 }} />
            <input 
              type="text" 
              className="search-pill-input" 
              placeholder="Enter Letter Reference Number (e.g. LET-2026-00001)"
              value={letterNo}
              onChange={(e) => setLetterNo(e.target.value)}
            />
            <button type="submit" className="search-pill-button" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </form>

        {error && (
          isRateLimited || secondsLeft > 0 ? (
            <div className="mt-4">
              <RateLimitWarning error={error} secondsLeft={secondsLeft} darkMode={darkMode} />
            </div>
          ) : (
            <div className="alert alert-danger d-flex align-items-center gap-2 mt-4 mb-0" role="alert">
              <ShieldAlert size={18} /> {error}
            </div>
          )
        )}
      </div>

      {result && (
        <div 
          className={`d-flex align-items-center py-4 ${
            darkMode ? "text-white" : "text-dark"
          } position-relative fade-in-up`}
          style={{
            background: "transparent",
            overflow: "hidden"
          }}
        >
          {/* GPU-Accelerated Pure CSS Hover Effects */}
          <style>{`
            .fade-in-up {
              animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            @keyframes fadeInUp {
              from {
                opacity: 0;
                transform: translateY(25px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
            .info-card-item {
              transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, background-color 0.2s ease;
              will-change: transform;
            }
            .info-card-item:hover {
              transform: translateY(-2px);
              background-color: ${darkMode ? '#172033' : '#ffffff'} !important;
              border-color: ${darkMode ? 'rgba(56, 189, 248, 0.5)' : '#10b981'} !important;
            }
            .verified-circle-anim {
              animation: circle-pulse 2s infinite ease-in-out;
            }
            .verified-icon-anim {
              animation: check-pop 8s infinite ease-in-out;
              transform-origin: center;
            }
            @keyframes check-pop {
              0% { transform: scale(1); }
              3% { transform: scale(1.2); }
              6% { transform: scale(1); }
              100% { transform: scale(1); }
            }
            @keyframes circle-pulse {
              0% { box-shadow: 0 0 0 0 ${darkMode ? 'rgba(16, 185, 129, 0.45)' : 'rgba(16, 185, 129, 0.25)'}; }
              70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
              100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
            }
          `}</style>

          <div className="w-100" style={{ zIndex: 2 }}>
            {/* SLT Branding Header */}
            <div className="text-center mb-4">
              <img src={logo} alt="SLT Logo" style={{ height: "32px", marginBottom: "8px" }} />
              <div 
                className="fw-bold text-uppercase"
                style={{
                  fontSize: "0.85rem",
                  color: darkMode ? "#f8fafc" : "#1e293b",
                  letterSpacing: "2.5px"
                }}
              >
                Sri Lanka Telecom
              </div>
              {/* Decorative subtle accent bar */}
              <div 
                className="mx-auto mt-2" 
                style={{ 
                  width: "24px", 
                  height: "3px", 
                  borderRadius: "1.5px",
                  background: darkMode ? "#38bdf8" : "#10b981"
                }}
              />
            </div>

            <div 
              className="card mx-auto border-0" 
              style={{ 
                maxWidth: "680px", 
                width: "100%",
                borderRadius: "28px",
                backgroundColor: "var(--bg-card)",
                boxShadow: darkMode 
                  ? "12px 12px 24px #04060a, -12px -12px 24px #121828" 
                  : "12px 12px 24px #cbd5e1, -12px -12px 24px #ffffff",
                overflow: "hidden"
              }}
            >
              <div className="card-body p-4 p-md-5">
                {/* Verified Header Badge */}
                <div className="text-center mb-5">
                  <div 
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4 verified-circle-anim"
                    style={{ 
                      width: "80px", 
                      height: "80px", 
                      backgroundColor: "rgba(16, 185, 129, 0.1)",
                      color: "#10b981" 
                    }}
                  >
                    <ShieldCheck size={40} className="verified-icon-anim" />
                  </div>
                  <h3 className="fw-bold text-success mb-1">Certificate Letter Verified</h3>
                  <p className="small mb-0" style={{ color: darkMode ? "#9ca3af" : "#6b7280" }}>Digitally approved by Sri Lanka Telecom</p>
                </div>


                {/* Details Grid */}
                <div className="row g-3">
                  <div className="col-md-6">
                    <InfoRow icon={BookOpen} label="Document Number / ID" value={result.certificateNo || result.internId} darkMode={darkMode} />
                    <InfoRow icon={School} label="Institution" value={result.institute} darkMode={darkMode} />
                    <InfoRow icon={Award} label="Degree / Course" value={result.degreeName} darkMode={darkMode} />
                  </div>
                  
                  <div className="col-md-6">
                    <InfoRow icon={User} label="Intern Name" value={result.name} darkMode={darkMode} />
                    <InfoRow icon={Calendar} label="Internship Period" value={
                      result.periodFrom && result.periodTo
                        ? `${formatDate(result.periodFrom)} - ${formatDate(result.periodTo)}`
                        : "N/A"
                    } darkMode={darkMode} />
                    <InfoRow icon={CheckCircle} label="Issue Date" value={formatDate(result.awardedDate)} darkMode={darkMode} />
                  </div>
                </div>

                {/* Project Details / Bullet Points */}
                {result.projectDetails && result.projectDetails.length > 0 && (
                  <div className="mt-5 p-4 rounded-4" style={{
                    backgroundColor: darkMode ? "rgba(255, 255, 255, 0.02)" : "#f8fafc",
                    border: darkMode ? "1px solid rgba(255, 255, 255, 0.03)" : "1px solid #e2e8f0",
                    textAlign: "left"
                  }}>
                    <h6 className="fw-bold mb-3 d-flex align-items-center" style={{
                      color: darkMode ? "#38bdf8" : "#10b981"
                    }}>
                      <FileText size={18} className="me-2" />
                      Internship Project Highlights & Work Activities
                    </h6>
                    <ul className="mb-0 ps-3" style={{ 
                      color: darkMode ? "rgba(255, 255, 255, 0.7)" : "#475569",
                      fontSize: "0.9rem",
                      lineHeight: "1.7"
                    }}>
                      {result.projectDetails.map((activity, index) => {
                        const cleanActivity = activity.replace(/^\s*[•\-\*]\s*/, "");
                        return <li key={index} className="mb-2">{cleanActivity}</li>;
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};



// Public QR Code Verification Handler (Certificate)
const VerifyCertificate = ({ darkMode }) => {
  const { id } = useParams();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const sig = searchParams.get("sig");
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [certData, setCertData] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(null);

  useEffect(() => {
    if (error && (isRateLimited || error.toLowerCase().includes("too many") || error.toLowerCase().includes("rate limit"))) {
      let seconds = 60;
      const secondsMatch = error.match(/(\d+)\s+seconds/i);
      const minutesMatch = error.match(/(\d+)\s+minutes/i);
      if (secondsMatch) seconds = parseInt(secondsMatch[1], 10);
      else if (minutesMatch) seconds = parseInt(minutesMatch[1], 10) * 60;
      setSecondsLeft(seconds);
    } else {
      setSecondsLeft(null);
    }
  }, [error, isRateLimited]);

  useEffect(() => {
    if (secondsLeft === null || secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft(prev => prev <= 1 ? 0 : prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  useEffect(() => {
    const verifyCert = async () => {
      try {
        setLoading(true);
        setError(null);
        setIsRateLimited(false);
        const response = await axios.get(
          `${API_BASE_URL}/api/certificates/verify/public/${id}?sig=${sig || ""}`
        );
        if (response.data && response.data.verified) {
          setCertData(response.data.data);
        } else {
          setError("This certificate record could not be verified.");
        }
      } catch (err) {
        console.error(err);
        if (err.response?.status === 429) {
          setIsRateLimited(true);
        }
        setError(err.response?.data?.message || "Failed to verify certificate.");
      } finally {
        setLoading(false);
      }
    };
    verifyCert();
  }, [id, sig]);

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  const InfoRow = ({ icon: Icon, label, value }) => (
    <div 
      className="info-card-item p-3 mb-2 rounded-4 d-flex align-items-center"
      style={{ 
        backgroundColor: darkMode ? "#111826" : "#ffffff",
        border: darkMode ? "1px solid rgba(255, 255, 255, 0.05)" : "1px solid #e2e8f0",
      }}
    >
      <div 
        className="p-2 rounded-3 me-3 d-flex align-items-center justify-content-center"
        style={{ 
          backgroundColor: darkMode ? "rgba(56, 189, 248, 0.08)" : "rgba(16, 185, 129, 0.08)",
          color: darkMode ? "#38bdf8" : "#10b981",
          width: "36px",
          height: "36px",
          flexShrink: 0
        }}
      >
        <Icon size={16} />
      </div>
      <div style={{ minWidth: 0 }}>
        <small 
          className="d-block text-uppercase fw-bold tracking-wider" 
          style={{ 
            fontSize: "0.62rem", 
            letterSpacing: "0.5px",
            color: darkMode ? "rgba(255, 255, 255, 0.4)" : "#64748b",
            marginBottom: "1px"
          }}
        >
          {label}
        </small>
        <span 
          className="fw-semibold text-truncate d-block" 
          style={{ 
            fontSize: "0.9rem",
            color: darkMode ? "#f8fafc" : "#1e293b"
          }}
        >
          {value || "N/A"}
        </span>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="container py-5 text-center flex-grow-1">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Verifying credentials with database registry...</p>
      </div>
    );
  }

  return (
    <div 
      className={`flex-grow-1 d-flex align-items-center py-4 ${
        darkMode ? "text-white" : "text-dark"
      } position-relative`}
      style={{
        background: "transparent",
        overflow: "hidden"
      }}
    >
      {/* GPU-Accelerated Pure CSS Hover Effects */}
      <style>{`
        .info-card-item {
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, background-color 0.2s ease;
          will-change: transform;
        }
        .info-card-item:hover {
          transform: translateY(-2px);
          background-color: ${darkMode ? '#172033' : '#ffffff'} !important;
          border-color: ${darkMode ? 'rgba(56, 189, 248, 0.5)' : '#10b981'} !important;
        }
        .verified-circle-anim {
          animation: circle-pulse 2s infinite ease-in-out;
        }
        .failed-circle-anim {
          animation: failed-circle-pulse 2s infinite ease-in-out;
        }
        .verified-icon-anim {
          animation: check-pop 8s infinite ease-in-out;
          transform-origin: center;
        }
        @keyframes check-pop {
          0% { transform: scale(1); }
          3% { transform: scale(1.2); }
          6% { transform: scale(1); }
          100% { transform: scale(1); }
        }
        @keyframes circle-pulse {
          0% { box-shadow: 0 0 0 0 ${darkMode ? 'rgba(16, 185, 129, 0.45)' : 'rgba(16, 185, 129, 0.25)'}; }
          70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
        @keyframes failed-circle-pulse {
          0% { box-shadow: 0 0 0 0 ${darkMode ? 'rgba(239, 68, 68, 0.45)' : 'rgba(239, 68, 68, 0.25)'}; }
          70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
        .rate-limit-circle-anim {
          animation: rate-limit-pulse 2s infinite ease-in-out;
        }
        .rate-limit-icon-anim {
          animation: clock-spin 15s infinite linear;
          transform-origin: center;
        }
      `}</style>

      <div className="container px-3" style={{ zIndex: 2 }}>
        {/* SLT Branding Header */}
        <div className="text-center mb-4">
          <img src={logo} alt="SLT Logo" style={{ height: "32px", marginBottom: "8px" }} />
          <div 
            className="fw-bold text-uppercase"
            style={{
              fontSize: "0.85rem",
              color: darkMode ? "#f8fafc" : "#1e293b",
              letterSpacing: "2.5px"
            }}
          >
            Sri Lanka Telecom
          </div>
          {/* Decorative subtle accent bar */}
          <div 
            className="mx-auto mt-2" 
            style={{ 
              width: "24px", 
              height: "3px", 
              borderRadius: "1.5px",
              background: darkMode ? "#38bdf8" : "#10b981"
            }}
          />
        </div>

        <div 
          className="card mx-auto border-0" 
          style={{ 
            maxWidth: "680px", 
            width: "100%",
            borderRadius: "28px",
            backgroundColor: "var(--bg-card)",
            boxShadow: darkMode 
              ? "12px 12px 24px #04060a, -12px -12px 24px #121828" 
              : "12px 12px 24px #cbd5e1, -12px -12px 24px #ffffff",
            overflow: "hidden"
          }}
        >
          <div className="card-body p-4 p-md-5">
            {error ? (
              isRateLimited || secondsLeft > 0 ? (
                <RateLimitWarning error={error} secondsLeft={secondsLeft} darkMode={darkMode} />
              ) : (
                <div className="text-center py-3">
                  <div 
                    className="mx-auto mb-3 d-flex align-items-center justify-content-center failed-circle-anim" 
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      backgroundColor: darkMode ? "rgba(239, 68, 68, 0.15)" : "rgba(239, 68, 68, 0.08)",
                      color: darkMode ? "#f87171" : "#ef4444",
                      border: darkMode ? "1px solid rgba(239, 68, 68, 0.3)" : "1px solid rgba(239, 68, 68, 0.2)"
                    }}
                  >
                    <div className="verified-icon-anim d-flex align-items-center justify-content-center">
                      <ShieldAlert size={28} />
                    </div>
                  </div>
                  <h5 
                    className="fw-bold mb-2"
                    style={{ color: darkMode ? "#f87171" : "#dc2626" }}
                  >
                    Verification Failed
                  </h5>
                  <p className="mb-3" style={{ fontSize: "0.85rem", color: darkMode ? "#94a3b8" : "#475569" }}>
                    {error}
                  </p>
                  <div 
                    className="p-3 rounded-3 small"
                    style={{ 
                      backgroundColor: darkMode ? "rgba(239, 68, 68, 0.05)" : "rgba(239, 68, 68, 0.02)",
                      border: "1px dashed rgba(239, 68, 68, 0.25)", 
                      fontSize: "0.8rem",
                      color: darkMode ? "#cbd5e1" : "#475569"
                    }}
                  >
                    <span className="fw-bold text-warning">Notice:</span> Only officially issued and approved certificates from the SLT Internship Management System are verify-compatible.
                  </div>
                </div>
              )
            ) : certData ? (
              <div>
                {/* Success Verification Badge */}
                <div className="text-center mb-4">
                  <div 
                    className="mx-auto mb-3 d-flex align-items-center justify-content-center verified-circle-anim" 
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      backgroundColor: darkMode ? "rgba(16, 185, 129, 0.15)" : "rgba(16, 185, 129, 0.08)",
                      color: darkMode ? "#34d399" : "#10b981",
                      border: darkMode ? "1px solid rgba(16, 185, 129, 0.3)" : "1px solid rgba(16, 185, 129, 0.2)"
                    }}
                  >
                    <div className="verified-icon-anim d-flex align-items-center justify-content-center">
                      <ShieldCheck size={28} />
                    </div>
                  </div>
                  
                  {/* Clean soft-colored Verified Badge without Bootstrap background overrides */}
                  <span 
                    className="d-inline-block px-3 py-1.5 rounded-pill fw-semibold text-uppercase tracking-wider mb-2" 
                    style={{ 
                      fontSize: "0.65rem", 
                      letterSpacing: "0.8px",
                      backgroundColor: darkMode ? "rgba(16, 185, 129, 0.15)" : "#e6f4ea",
                      color: darkMode ? "#34d399" : "#137333",
                      border: darkMode ? "1px solid rgba(16, 185, 129, 0.25)" : "1px solid #a8dab5"
                    }}
                  >
                    ✓ Verified Credential
                  </span>
                  
                  <h3 
                    className="fw-bold mt-1 mb-2" 
                    style={{ 
                      color: darkMode ? "#f8fafc" : "#1e293b",
                      fontSize: "1.5rem",
                      letterSpacing: "-0.3px"
                    }}
                  >
                    Credentials Authenticated
                  </h3>
                  <p className="small mb-0" style={{ color: darkMode ? "#64748b" : "#475569", fontSize: "0.85rem" }}>
                    This trainee certificate is registered and officially approved.
                  </p>
                </div>

                {/* Details Section */}
                <div 
                  className="p-4 rounded-4"
                  style={{
                    backgroundColor: darkMode ? "#0b0f19" : "#f1f5f9",
                    border: darkMode ? "1px solid rgba(255, 255, 255, 0.03)" : "1px solid #e2e8f0"
                  }}
                >
                  <div className="row g-3">
                    <div className="col-md-6 pe-md-3">
                      {certData.officialCertificateNo && certData.officialCertificateNo !== "N/A" && certData.officialCertificateNo !== certData.certificateNo ? (
                        <>
                          <InfoRow icon={FileText} label="Certificate Serial Number" value={certData.officialCertificateNo} />
                          <InfoRow icon={Award} label="Verification Reference ID" value={certData.certificateNo} />
                        </>
                      ) : (
                        <InfoRow icon={Award} label="Certificate Number" value={certData.certificateNo} />
                      )}
                      <InfoRow icon={User} label="Trainee Name" value={certData.name} />
                      <InfoRow icon={BookOpen} label="Degree / Course" value={certData.degreeName} />
                      <InfoRow icon={School} label="Institution" value={certData.institute} />
                      <InfoRow icon={Clock} label="Date Issued" value={formatDate(certData.awardedDate)} />
                    </div>
                    <div className="col-md-6 ps-md-3">
                      <InfoRow icon={UserCheck} label="Assigned Supervisor" value={certData.assignedSupervisorName} />
                      <InfoRow icon={Briefcase} label="Organization" value={certData.organizationName} />
                      <InfoRow icon={MapPin} label="Cost Center / Dept." value={certData.sectionUnit} />
                      <InfoRow icon={Calendar} label="Training Period" value={`From ${formatDate(certData.periodFrom)} to ${formatDate(certData.periodTo)}`} />
                    </div>
                  </div>
                </div>


              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

// Public QR Code Verification Handler (Letter)
const VerifyLetter = ({ darkMode }) => {
  const { id } = useParams();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const sig = searchParams.get("sig");
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [letterData, setLetterData] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(null);

  useEffect(() => {
    if (error && (isRateLimited || error.toLowerCase().includes("too many") || error.toLowerCase().includes("rate limit"))) {
      let seconds = 60;
      const secondsMatch = error.match(/(\d+)\s+seconds/i);
      const minutesMatch = error.match(/(\d+)\s+minutes/i);
      if (secondsMatch) seconds = parseInt(secondsMatch[1], 10);
      else if (minutesMatch) seconds = parseInt(minutesMatch[1], 10) * 60;
      setSecondsLeft(seconds);
    } else {
      setSecondsLeft(null);
    }
  }, [error, isRateLimited]);

  useEffect(() => {
    if (secondsLeft === null || secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft(prev => prev <= 1 ? 0 : prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  useEffect(() => {
    const verifyLetter = async () => {
      try {
        setLoading(true);
        setError(null);
        setIsRateLimited(false);
        const response = await axios.get(
          `${API_BASE_URL}/api/certificate-letters/verify/public/${id}?sig=${sig || ""}`
        );
        if (response.data && response.data.verified) {
          setLetterData(response.data.data);
        } else {
          setError("This letter record could not be verified.");
        }
      } catch (err) {
        console.error(err);
        if (err.response?.status === 429) {
          setIsRateLimited(true);
        }
        setError(err.response?.data?.message || "Failed to verify letter.");
      } finally {
        setLoading(false);
      }
    };
    verifyLetter();
  }, [id, sig]);

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  const InfoRow = ({ icon: Icon, label, value }) => (
    <div 
      className="info-card-item p-3 mb-2 rounded-4 d-flex align-items-center"
      style={{ 
        backgroundColor: darkMode ? "#111826" : "#ffffff",
        border: darkMode ? "1px solid rgba(255, 255, 255, 0.05)" : "1px solid #e2e8f0",
      }}
    >
      <div 
        className="p-2 rounded-3 me-3 d-flex align-items-center justify-content-center"
        style={{ 
          backgroundColor: darkMode ? "rgba(56, 189, 248, 0.08)" : "rgba(16, 185, 129, 0.08)",
          color: darkMode ? "#38bdf8" : "#10b981",
          width: "36px",
          height: "36px",
          flexShrink: 0
        }}
      >
        <Icon size={16} />
      </div>
      <div style={{ minWidth: 0 }}>
        <small 
          className="d-block text-uppercase fw-bold tracking-wider" 
          style={{ 
            fontSize: "0.62rem", 
            letterSpacing: "0.5px",
            color: darkMode ? "rgba(255, 255, 255, 0.4)" : "#64748b",
            marginBottom: "1px"
          }}
        >
          {label}
        </small>
        <span 
          className="fw-semibold text-truncate d-block" 
          style={{ 
            fontSize: "0.9rem",
            color: darkMode ? "#f8fafc" : "#1e293b"
          }}
        >
          {value || "N/A"}
        </span>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="container py-5 text-center flex-grow-1">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Verifying letter registry details...</p>
      </div>
    );
  }

  return (
    <div 
      className={`flex-grow-1 d-flex align-items-center py-4 ${
        darkMode ? "text-white" : "text-dark"
      } position-relative`}
      style={{
        background: "transparent",
        overflow: "hidden"
      }}
    >
      {/* GPU-Accelerated Pure CSS Hover Effects */}
      <style>{`
        .info-card-item {
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, background-color 0.2s ease;
          will-change: transform;
        }
        .info-card-item:hover {
          transform: translateY(-2px);
          background-color: ${darkMode ? '#172033' : '#ffffff'} !important;
          border-color: ${darkMode ? 'rgba(56, 189, 248, 0.5)' : '#10b981'} !important;
        }
        .verified-circle-anim {
          animation: circle-pulse 2s infinite ease-in-out;
        }
        .failed-circle-anim {
          animation: failed-circle-pulse 2s infinite ease-in-out;
        }
        .verified-icon-anim {
          animation: check-pop 8s infinite ease-in-out;
          transform-origin: center;
        }
        @keyframes check-pop {
          0% { transform: scale(1); }
          3% { transform: scale(1.2); }
          6% { transform: scale(1); }
          100% { transform: scale(1); }
        }
        @keyframes circle-pulse {
          0% { box-shadow: 0 0 0 0 ${darkMode ? 'rgba(16, 185, 129, 0.45)' : 'rgba(16, 185, 129, 0.25)'}; }
          70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
        @keyframes failed-circle-pulse {
          0% { box-shadow: 0 0 0 0 ${darkMode ? 'rgba(239, 68, 68, 0.45)' : 'rgba(239, 68, 68, 0.25)'}; }
          70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
        .rate-limit-circle-anim {
          animation: rate-limit-pulse 2s infinite ease-in-out;
        }
        .rate-limit-icon-anim {
          animation: clock-spin 15s infinite linear;
          transform-origin: center;
        }
      `}</style>

      <div className="container px-3" style={{ zIndex: 2 }}>
        {/* SLT Branding Header */}
        <div className="text-center mb-4">
          <img src={logo} alt="SLT Logo" style={{ height: "32px", marginBottom: "8px" }} />
          <div 
            className="fw-bold text-uppercase"
            style={{
              fontSize: "0.85rem",
              color: darkMode ? "#f8fafc" : "#1e293b",
              letterSpacing: "2.5px"
            }}
          >
            Sri Lanka Telecom
          </div>
          {/* Decorative subtle accent bar */}
          <div 
            className="mx-auto mt-2" 
            style={{ 
              width: "24px", 
              height: "3px", 
              borderRadius: "1.5px",
              background: darkMode ? "#38bdf8" : "#10b981"
            }}
          />
        </div>

        <div 
          className="card mx-auto border-0" 
          style={{ 
            maxWidth: "680px", 
            width: "100%",
            borderRadius: "28px",
            backgroundColor: "var(--bg-card)",
            boxShadow: darkMode 
              ? "12px 12px 24px #04060a, -12px -12px 24px #121828" 
              : "12px 12px 24px #cbd5e1, -12px -12px 24px #ffffff",
            overflow: "hidden"
          }}
        >
          <div className="card-body p-4 p-md-5">
            {error ? (
              isRateLimited || secondsLeft > 0 ? (
                <RateLimitWarning error={error} secondsLeft={secondsLeft} darkMode={darkMode} />
              ) : (
                <div className="text-center py-3">
                  <div 
                    className="mx-auto mb-3 d-flex align-items-center justify-content-center failed-circle-anim" 
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      backgroundColor: darkMode ? "rgba(239, 68, 68, 0.15)" : "rgba(239, 68, 68, 0.08)",
                      color: darkMode ? "#f87171" : "#ef4444",
                      border: darkMode ? "1px solid rgba(239, 68, 68, 0.3)" : "1px solid rgba(239, 68, 68, 0.2)"
                    }}
                  >
                    <div className="verified-icon-anim d-flex align-items-center justify-content-center">
                      <ShieldAlert size={28} />
                    </div>
                  </div>
                  <h5 
                    className="fw-bold mb-2"
                    style={{ color: darkMode ? "#f87171" : "#dc2626" }}
                  >
                    Verification Failed
                  </h5>
                  <p className="mb-3" style={{ fontSize: "0.85rem", color: darkMode ? "#94a3b8" : "#475569" }}>
                    {error}
                  </p>
                  <div 
                    className="p-3 rounded-3 small"
                    style={{ 
                      backgroundColor: darkMode ? "rgba(239, 68, 68, 0.05)" : "rgba(239, 68, 68, 0.02)",
                      border: "1px dashed rgba(239, 68, 68, 0.25)", 
                      fontSize: "0.8rem",
                      color: darkMode ? "#cbd5e1" : "#475569"
                    }}
                  >
                    <span className="fw-bold text-warning">Notice:</span> Only officially issued and approved letters from the SLT Internship Management System are verify-compatible.
                  </div>
                </div>
              )
            ) : letterData ? (
              <div>
                {/* Verified Header Badge */}
                <div className="text-center mb-5">
                  <div 
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4 verified-circle-anim"
                    style={{ 
                      width: "80px", 
                      height: "80px", 
                      backgroundColor: "rgba(16, 185, 129, 0.1)",
                      color: "#10b981" 
                    }}
                  >
                    <ShieldCheck size={40} className="verified-icon-anim" />
                  </div>
                  <h3 className="fw-bold text-success mb-1">Certificate Letter Verified</h3>
                  <p className="small mb-0" style={{ color: darkMode ? "#9ca3af" : "#6b7280" }}>Digitally approved by Sri Lanka Telecom</p>
                </div>


                {/* Details Grid */}
                <div className="row g-3">
                  <div className="col-md-6">
                    <InfoRow icon={BookOpen} label="Document Number / ID" value={letterData.certificateNo || letterData.internId} />
                    <InfoRow icon={School} label="Institution" value={letterData.institute} />
                    <InfoRow icon={Award} label="Degree / Course" value={letterData.degreeName} />
                  </div>
                  
                  <div className="col-md-6">
                    <InfoRow icon={User} label="Intern Name" value={letterData.name} />
                    <InfoRow icon={Calendar} label="Internship Period" value={
                      letterData.periodFrom && letterData.periodTo
                        ? `${formatDate(letterData.periodFrom)} - ${formatDate(letterData.periodTo)}`
                        : "N/A"
                    } />
                    <InfoRow icon={CheckCircle} label="Issue Date" value={formatDate(letterData.awardedDate)} />
                  </div>
                </div>

                {/* Project Details / Bullet Points */}
                {letterData.projectDetails && letterData.projectDetails.length > 0 && (
                  <div className="mt-5 p-4 rounded-4" style={{
                    backgroundColor: darkMode ? "rgba(255, 255, 255, 0.02)" : "#f8fafc",
                    border: darkMode ? "1px solid rgba(255, 255, 255, 0.03)" : "1px solid #e2e8f0",
                    textAlign: "left"
                  }}>
                    <h6 className="fw-bold mb-3 d-flex align-items-center" style={{
                      color: darkMode ? "#38bdf8" : "#10b981"
                    }}>
                      <FileText size={18} className="me-2" />
                      Internship Project Highlights & Work Activities
                    </h6>
                    <ul className="mb-0 ps-3" style={{ 
                      color: darkMode ? "rgba(255, 255, 255, 0.7)" : "#475569",
                      fontSize: "0.9rem",
                      lineHeight: "1.7"
                    }}>
                      {letterData.projectDetails.map((activity, index) => {
                        const cleanActivity = activity.replace(/^\s*[•\-\*]\s*/, "");
                        return <li key={index} className="mb-2">{cleanActivity}</li>;
                      })}
                    </ul>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

function AppContent({ darkMode, toggleDarkMode }) {
  const location = useLocation();
  const [prevIndex, setPrevIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState("");
  const [animKey, setAnimKey] = useState(location.pathname);

  const getPathIndex = (pathname) => {
    if (pathname === "/") return 0;
    if (pathname.startsWith("/search-certificates") || pathname.startsWith("/verify-certificate")) return 1;
    if (pathname.startsWith("/search-letters") || pathname.startsWith("/verify-letter")) return 2;
    return 0;
  };

  useEffect(() => {
    const currentIndex = getPathIndex(location.pathname);
    const oldIndex = prevIndex;
    
    if (currentIndex > oldIndex) {
      setSlideDirection("slide-from-right");
    } else if (currentIndex < oldIndex) {
      setSlideDirection("slide-from-left");
    } else {
      setSlideDirection("");
    }
    
    setPrevIndex(currentIndex);
    setAnimKey(location.pathname);
  }, [location.pathname]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <main className={`flex-grow-1 d-flex align-items-center py-4 page-transition-container ${slideDirection}`} key={animKey}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/search-certificates" element={<SearchCertificates darkMode={darkMode} />} />
          <Route path="/search-letters" element={<SearchLetters darkMode={darkMode} />} />
          <Route path="/verify-certificate/:id" element={<VerifyCertificate darkMode={darkMode} />} />
          <Route path="/verify-letter/:id" element={<VerifyLetter darkMode={darkMode} />} />
        </Routes>
      </main>

      <footer className="py-3 text-center border-top" style={{ borderColor: "var(--border)" }}>
        <small className="text-muted">
          Sri Lanka Telecom PLC © {new Date().getFullYear()} • Secure Trainee Credentials Registry
        </small>
      </footer>
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const [loading, setLoading] = useState(true);
  const [fade, setFade] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      const next = !prev;
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", darkMode);
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => {
        setFade(true);
        setTimeout(() => {
          setLoading(false);
        }, 500);
      }, 700);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  return (
    <Router>
      {loading && (
        <div className={`preloader-overlay ${darkMode ? "dark" : ""} ${fade ? "fade-out" : ""}`}>
          <div className="preloader-content">
            <div className="preloader-logo-wrap">
              <img src={authentixLogo} alt="Authentix" className="preloader-logo" />
              <div className="preloader-glow"></div>
            </div>
            <div className="preloader-spinner"></div>
            <span className="preloader-text">Loading Authentix...</span>
          </div>
        </div>
      )}
      <AppContent darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
    </Router>
  );
}

export default App;

