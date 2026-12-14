import { useState } from 'react';
import {
  CATEGORIES,
  LEVELS,
  getMemberName,
  getOfferStats,
} from '../logic/skillSwapEngine';
import { formatDateTime } from '../utils/format';
import OfferPictorial from './OfferPictorial';

const FAQ_ITEMS = [
  {
    q: 'How do time credits work?',
    a: 'Every member starts with 10 credits. Booking a session deducts its cost immediately, and mentors earn those credits once they mark the session Completed after its start time.',
  },
  {
    q: 'What is the cancellation & refund policy?',
    a: 'Cancelling 2 hours or more before the session start time gives a 100% refund. Cancelling less than 2 hours before start refunds half (floored: Math.floor(cost * 0.5)) and frees the slot.',
  },
  {
    q: 'Why can a booking be blocked?',
    a: 'Bookings are blocked if you lack credits, try to book your own offer, pick a past or taken slot, already have 3 active Booked sessions, or have an overlapping Booked session.',
  },
  {
    q: 'How are offer ratings calculated?',
    a: 'Learners can rate each Completed session once from 1 to 5 stars. The Marketplace displays the live average across all rated completions for that offer.',
  },
];

export default function MarketplaceView({
  state,
  currentMemberId,
  onBook,
  onNavigate,
}) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const [durationFilter, setDurationFilter] = useState('All');
  const [hideFullyBooked, setHideFullyBooked] = useState(false);
  const [sortBy, setSortBy] = useState('rating-desc');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedSlots, setSelectedSlots] = useState({});
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const now = new Date();
  const q = search.trim().toLowerCase();

  const allEnriched = state.offers.map((offer) => {
    const mentorName = getMemberName(state, offer.mentorId);
    const stats = getOfferStats(state, offer, now);
    return { offer, mentorName, stats };
  });

  const totalOpenSlots = allEnriched.reduce(
    (sum, item) => sum + item.stats.openSlotCount,
    0
  );
  const activeBookedCount = state.bookings.filter(
    (b) => b.status === 'Booked'
  ).length;
  const completedCount = state.bookings.filter(
    (b) => b.status === 'Completed'
  ).length;

  const filteredOffers = allEnriched
    .filter(({ offer, mentorName, stats }) => {
      if (q) {
        const matchesTitle = offer.title.toLowerCase().includes(q);
        const matchesMentor = mentorName.toLowerCase().includes(q);
        if (!matchesTitle && !matchesMentor) return false;
      }
      if (category !== 'All' && offer.category !== category) return false;
      if (level !== 'All' && offer.level !== level) return false;
      if (
        durationFilter !== 'All' &&
        offer.duration !== Number(durationFilter)
      ) {
        return false;
      }
      if (hideFullyBooked && stats.isFullyBooked) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'cost-asc') {
        return a.offer.cost - b.offer.cost;
      }
      if (sortBy === 'cost-desc') {
        return b.offer.cost - a.offer.cost;
      }
      const rA = a.stats.averageRating ?? -1;
      const rB = b.stats.averageRating ?? -1;
      if (rB !== rA) return rB - rA;
      return a.offer.cost - b.offer.cost;
    });

  const handleSlotChange = (offerId, slotId) => {
    setSelectedSlots((prev) => ({ ...prev, [offerId]: slotId }));
  };

  const featuredOffer =
    allEnriched.find((item) => !item.stats.isFullyBooked) || allEnriched[0];

  return (
    <section aria-labelledby="marketplace-heading">
      {/* Editorial Hero */}
      <div className="hero-banner">
        <div>
          <span className="hero-eyebrow">
            <span className="live-dot" aria-hidden="true" />
            Live Peer Exchange &bull; Next 7 Days
          </span>
          <h2 className="hero-headline">
            Learning Is an <span className="serif-italic">Art.</span>
            <br />
            Exchange It <span className="serif-italic">Together.</span>
          </h2>
          <p className="hero-copy">
            Trade 30 or 60 minute mentoring sessions with fellow students using
            time credits. Book an open slot, teach a skill on your Mentor Desk,
            and track every credit in your ledger.
          </p>
          <div className="hero-stats-row">
            <div className="hero-stat-pill">
              <strong>{state.offers.length}</strong>
              <span>Skill Offers</span>
            </div>
            <div className="hero-stat-pill">
              <strong>{totalOpenSlots}</strong>
              <span>Open Slots</span>
            </div>
            <div className="hero-stat-pill">
              <strong>{activeBookedCount}</strong>
              <span>Active Booked</span>
            </div>
            <div className="hero-stat-pill">
              <strong>{completedCount}</strong>
              <span>Completed</span>
            </div>
          </div>
        </div>

        {featuredOffer && (
          <div className="hero-deck" aria-hidden="true">
            <div className="deck-card deck-card-back">
              <span className="badge badge-category">Peer Verified</span>
              <h3 className="offer-title" style={{ marginTop: '0.5rem' }}>
                Earn Credits Teaching
              </h3>
              <p className="muted" style={{ marginTop: '0.25rem' }}>
                Publish slots on Mentor Desk
              </p>
            </div>
            <div className="deck-card deck-card-front">
              <OfferPictorial
                category={featuredOffer.offer.category}
                duration={featuredOffer.offer.duration}
                offerId={`hero-${featuredOffer.offer.id}`}
              />
              <div className="card-top" style={{ marginTop: '0.65rem' }}>
                <span className="badge badge-category">
                  {featuredOffer.offer.category}
                </span>
                <span className="badge level-beginner">Featured</span>
              </div>
              <h3 className="offer-title" style={{ marginTop: '0.6rem' }}>
                {featuredOffer.offer.title}
              </h3>
              <p className="offer-mentor" style={{ marginTop: '0.25rem' }}>
                with {featuredOffer.mentorName}
              </p>
              <div
                style={{
                  marginTop: '0.75rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <strong>{featuredOffer.offer.cost} credits</strong>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onNavigate?.('mentor')}
                >
                  Offer a Skill
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Category Marquee */}
      <div className="marquee-wrap" aria-label="Quick category filter">
        <div className="marquee-track">
          {['All', ...CATEGORIES, 'All', ...CATEGORIES].map((cat, idx) => (
            <button
              key={`${cat}-${idx}`}
              type="button"
              className={`marquee-pill ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat === 'All' ? 'All Skills' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="section-header">
        <div>
          <h2 id="marketplace-heading">Skill Marketplace</h2>
          <p className="muted">
            Search, filter by category, level, or duration, and sort by rating or cost.
          </p>
        </div>
        <div className="toolbar-right">
          <div className="view-toggle" role="group" aria-label="Layout mode">
            <button
              type="button"
              className={viewMode === 'grid' ? 'active' : ''}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </button>
            <button
              type="button"
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
          </div>
          <span className="count-pill">{filteredOffers.length} offers shown</span>
        </div>
      </div>

      <div className="filters-bar">
        <div className="field">
          <label htmlFor="market-search">Search title or mentor</label>
          <input
            id="market-search"
            type="search"
            placeholder="e.g. React, Priya, Guitar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="market-category">Category</label>
          <select
            id="market-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="market-level">Level</label>
          <select
            id="market-level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="All">All Levels</option>
            {LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="market-duration">Duration</label>
          <select
            id="market-duration"
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
          >
            <option value="All">Any Duration</option>
            <option value="30">30 min</option>
            <option value="60">60 min</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="market-sort">Sort by</label>
          <select
            id="market-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="rating-desc">Highest Rated</option>
            <option value="cost-asc">Lowest Cost</option>
            <option value="cost-desc">Highest Cost</option>
          </select>
        </div>

        <div className="checkbox-field">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={hideFullyBooked}
              onChange={(e) => setHideFullyBooked(e.target.checked)}
            />
            Hide Fully Booked
          </label>
        </div>
      </div>

      {filteredOffers.length === 0 ? (
        <div className="empty-state">
          <p>No skill offers match your search or filter criteria.</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setSearch('');
              setCategory('All');
              setLevel('All');
              setDurationFilter('All');
              setHideFullyBooked(false);
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'offers-grid' : 'offers-list'}>
          {filteredOffers.map(({ offer, mentorName, stats }, index) => {
            const isOwnOffer = offer.mentorId === currentMemberId;
            const activeSlotId =
              selectedSlots[offer.id] &&
              stats.openSlots.some((s) => s.id === selectedSlots[offer.id])
                ? selectedSlots[offer.id]
                : stats.openSlots[0]?.id || '';

            return (
              <article
                key={offer.id}
                className="card offer-card"
                style={{ animationDelay: `${Math.min(index, 11) * 45}ms` }}
              >
                {viewMode === 'grid' && (
                  <OfferPictorial
                    category={offer.category}
                    duration={offer.duration}
                    offerId={offer.id}
                  />
                )}
                <div className="offer-card-body">
                  <div className="card-top">
                    <span className="badge badge-category">{offer.category}</span>
                    <span
                      className={`badge badge-level level-${offer.level.toLowerCase()}`}
                    >
                      {offer.level}
                    </span>
                  </div>

                  <h3 className="offer-title" style={{ marginTop: '0.6rem' }}>
                    {offer.title}
                  </h3>
                  <p className="offer-mentor" style={{ marginTop: '0.2rem' }}>
                    Mentor: <strong>{mentorName}</strong>
                    {isOwnOffer && <span className="own-tag"> (You)</span>}
                  </p>
                </div>

                <dl className="offer-meta">
                  <div>
                    <dt>Duration</dt>
                    <dd>{offer.duration} min</dd>
                  </div>
                  <div>
                    <dt>Cost</dt>
                    <dd>
                      {offer.cost} credit{offer.cost === 1 ? '' : 's'}
                    </dd>
                  </div>
                  <div>
                    <dt>Rating</dt>
                    <dd>
                      {stats.averageRating !== null
                        ? `★ ${stats.averageRating.toFixed(1)} (${stats.ratingCount})`
                        : 'No ratings'}
                    </dd>
                  </div>
                  <div>
                    <dt>Open Slots</dt>
                    <dd>
                      {stats.isFullyBooked ? (
                        <span className="text-danger">Fully Booked</span>
                      ) : (
                        `${stats.openSlotCount} open`
                      )}
                    </dd>
                  </div>
                </dl>

                <div className="offer-booking-box">
                  {stats.isFullyBooked ? (
                    <button type="button" className="btn btn-disabled" disabled>
                      Fully Booked
                    </button>
                  ) : isOwnOffer ? (
                    <button type="button" className="btn btn-disabled" disabled>
                      Your Own Offer
                    </button>
                  ) : (
                    <>
                      <label htmlFor={`slot-select-${offer.id}`} className="sr-only">
                        Choose time slot for {offer.title}
                      </label>
                      <select
                        id={`slot-select-${offer.id}`}
                        value={activeSlotId}
                        onChange={(e) => handleSlotChange(offer.id, e.target.value)}
                      >
                        {stats.openSlots.map((slot) => (
                          <option key={slot.id} value={slot.id}>
                            {formatDateTime(slot.startTime)}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => onBook(offer.id, activeSlotId)}
                      >
                        Book ({offer.cost} cr)
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Editorial FAQ Accordion */}
      <div className="faq-section">
        <div className="faq-header">
          <h2>
            Essential <span className="serif-italic">questions</span> answered.
          </h2>
          <p className="muted">
            Everything you need to know about SkillSwap time-credit rules.
          </p>
        </div>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">
                    +
                  </span>
                </button>
                {isOpen && <div className="faq-answer">{item.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
