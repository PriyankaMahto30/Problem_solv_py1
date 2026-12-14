import { useEffect, useState } from 'react';
import {
  DEMO_MEMBERS,
  bookSession,
  cancelBooking,
  completeBooking,
  createOffer,
  getMemberBalance,
  loadState,
  rateBooking,
  resetState,
  saveState,
} from './logic/skillSwapEngine';
import MarketplaceView from './components/MarketplaceView';
import WalletView from './components/WalletView';
import MySessionsView from './components/MySessionsView';
import MentorDeskView from './components/MentorDeskView';
import UserManualView from './components/UserManualView';
import AiChatbot from './components/AiChatbot';
import './App.css';

const TABS = [
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'wallet', label: 'Wallet' },
  { id: 'sessions', label: 'My Sessions' },
  { id: 'mentor', label: 'Mentor Desk' },
  { id: 'manual', label: 'User Manual' },
];

const THEMES = [
  { id: 'atelier', label: 'Warm Atelier' },
  { id: 'midnight', label: 'Midnight Studio' },
  { id: 'mint', label: 'Nordic Mint' },
  { id: 'slate', label: 'Classic Slate' },
];

const THEME_STORAGE_KEY = 'skillswap_theme_v1';

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [currentMemberId, setCurrentMemberId] = useState(DEMO_MEMBERS[0].id);
  const [activeTab, setActiveTab] = useState('marketplace');
  const [feedback, setFeedback] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) || 'atelier';
    } catch {
      return 'atelier';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const members = state.members || DEMO_MEMBERS;
  const currentBalance = getMemberBalance(state, currentMemberId);

  const applyEngineResult = (result) => {
    if (!result.ok) {
      setFeedback({ type: 'error', text: result.error });
      return result;
    }
    saveState(result.state);
    setState(result.state);
    setFeedback({ type: 'success', text: result.message });
    return result;
  };

  const handleBook = (offerId, slotId) => {
    const result = bookSession(state, {
      learnerId: currentMemberId,
      offerId,
      slotId,
    });
    return applyEngineResult(result);
  };

  const handleCancel = (bookingId) => {
    const result = cancelBooking(state, {
      memberId: currentMemberId,
      bookingId,
    });
    return applyEngineResult(result);
  };

  const handleComplete = (bookingId) => {
    const result = completeBooking(state, {
      mentorId: currentMemberId,
      bookingId,
    });
    return applyEngineResult(result);
  };

  const handleRate = (bookingId, rating) => {
    const result = rateBooking(state, {
      memberId: currentMemberId,
      bookingId,
      rating,
    });
    return applyEngineResult(result);
  };

  const handleCreateOffer = (offerData) => {
    const result = createOffer(state, {
      mentorId: currentMemberId,
      ...offerData,
    });
    return applyEngineResult(result);
  };

  const handleResetDemo = () => {
    const fresh = resetState();
    setState(fresh);
    setFeedback({
      type: 'success',
      text: 'Demo data reset to initial seed state relative to current time.',
    });
  };

  const handleMemberSwitch = (e) => {
    setCurrentMemberId(e.target.value);
    setFeedback(null);
  };

  return (
    <div className="app-shell">
      <div className="app-bg-layer" aria-hidden="true" />
      <div className="app-bg-overlay" aria-hidden="true" />

      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="app-header">
        <div className="header-inner">
          <div className="brand-block">
            <div className="brand-title-row">
              <h1>
                Skill<span className="serif-italic">Swap</span>
              </h1>
              <span className="roll-badge">Roll Number: [2601010016]</span>
            </div>
            <p className="brand-subtitle">
              Peer Skill Exchange &bull; Pay with Time Credits
            </p>
          </div>

          <div className="header-controls">
            <div className="control-group">
              <label htmlFor="theme-select">Theme</label>
              <select
                id="theme-select"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                {THEMES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="control-group">
              <label htmlFor="member-select">Active Member</label>
              <select
                id="member-select"
                value={currentMemberId}
                onChange={handleMemberSwitch}
              >
                {members.map((member) => {
                  const bal = getMemberBalance(state, member.id);
                  return (
                    <option key={member.id} value={member.id}>
                      {member.name} ({bal} cr)
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="balance-pill" aria-live="polite">
              <span className="live-dot" aria-hidden="true" />
              Balance: <strong>{currentBalance} credits</strong>
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleResetDemo}
            >
              Reset Demo
            </button>
          </div>
        </div>

        <nav className="nav-tabs" aria-label="Main navigation">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              aria-current={activeTab === tab.id ? 'page' : undefined}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="main-content">
        {feedback && (
          <div
            role={feedback.type === 'error' ? 'alert' : 'status'}
            className={`feedback-banner ${feedback.type}`}
          >
            <span>{feedback.text}</span>
            <button
              type="button"
              className="feedback-close"
              aria-label="Dismiss message"
              onClick={() => setFeedback(null)}
            >
              &times;
            </button>
          </div>
        )}

        <div key={activeTab} className="view-animate">
          {activeTab === 'marketplace' && (
            <MarketplaceView
              state={state}
              currentMemberId={currentMemberId}
              onBook={handleBook}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'wallet' && (
            <WalletView state={state} currentMemberId={currentMemberId} />
          )}

          {activeTab === 'sessions' && (
            <MySessionsView
              state={state}
              currentMemberId={currentMemberId}
              onCancel={handleCancel}
              onRate={handleRate}
            />
          )}

          {activeTab === 'mentor' && (
            <MentorDeskView
              state={state}
              currentMemberId={currentMemberId}
              onCreateOffer={handleCreateOffer}
              onCompleteBooking={handleComplete}
            />
          )}

          {activeTab === 'manual' && <UserManualView />}
        </div>
      </main>

      <AiChatbot state={state} currentMemberId={currentMemberId} />
    </div>
  );
}
