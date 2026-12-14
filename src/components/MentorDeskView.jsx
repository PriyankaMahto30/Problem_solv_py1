import { useState } from 'react';
import {
  CATEGORIES,
  DURATIONS,
  LEVELS,
  getMemberName,
} from '../logic/skillSwapEngine';
import {
  formatDateTime,
  formatTimeRange,
  toLocalDateTimeInputValue,
} from '../utils/format';

export default function MentorDeskView({
  state,
  currentMemberId,
  onCreateOffer,
  onCompleteBooking,
}) {
  const defaultSlotDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
  defaultSlotDate.setMinutes(0, 0, 0);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [level, setLevel] = useState(LEVELS[0]);
  const [duration, setDuration] = useState(30);
  const [cost, setCost] = useState(2);
  const [slotInput, setSlotInput] = useState(toLocalDateTimeInputValue(defaultSlotDate));
  const [slots, setSlots] = useState([]);
  const [slotError, setSlotError] = useState('');

  const nowMs = Date.now();

  const mentorBookings = state.bookings
    .filter((b) => b.mentorId === currentMemberId)
    .slice()
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  const getOfferTitle = (offerId) =>
    state.offers.find((o) => o.id === offerId)?.title || offerId;

  const handleAddSlot = () => {
    setSlotError('');
    if (!slotInput) {
      setSlotError('Pick a date and time before adding a slot.');
      return;
    }
    const parsed = new Date(slotInput);
    if (Number.isNaN(parsed.getTime())) {
      setSlotError('Invalid date/time.');
      return;
    }
    const iso = parsed.toISOString();
    if (slots.includes(iso)) {
      setSlotError('That slot is already added.');
      return;
    }
    setSlots((prev) => [...prev, iso]);
  };

  const handleRemoveSlot = (isoToRemove) => {
    setSlots((prev) => prev.filter((s) => s !== isoToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSlotError('');
    const result = onCreateOffer({
      title,
      category,
      level,
      duration: Number(duration),
      cost: Number(cost),
      slots,
    });
    if (result?.ok) {
      setTitle('');
      setSlots([]);
    }
  };

  return (
    <section aria-labelledby="mentor-heading" className="mentor-layout">
      <div className="card">
        <h2 id="mentor-heading">Create a Skill Offer</h2>
        <p className="muted">
          Publish a session for peers to book. Slots must be in the future (within 7 days).
        </p>

        <form onSubmit={handleSubmit} className="offer-form" noValidate>
          <div className="field">
            <label htmlFor="offer-title">Offer Title</label>
            <input
              id="offer-title"
              type="text"
              placeholder="e.g. Intro to SQL Joins"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="offer-category">Category</label>
              <select
                id="offer-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="offer-level">Level</label>
              <select
                id="offer-level"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="offer-duration">Duration (minutes)</label>
              <select
                id="offer-duration"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
              >
                {DURATIONS.map((dur) => (
                  <option key={dur} value={dur}>
                    {dur} min
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="offer-cost">Cost (1–5 credits)</label>
              <input
                id="offer-cost"
                type="number"
                min={1}
                max={5}
                step={1}
                value={cost}
                onChange={(e) => setCost(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="offer-slot-input">Add Future Time Slot</label>
            <div className="slot-adder">
              <input
                id="offer-slot-input"
                type="datetime-local"
                value={slotInput}
                onChange={(e) => setSlotInput(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleAddSlot}
              >
                Add Slot
              </button>
            </div>
            {slotError && <small className="text-danger">{slotError}</small>}
          </div>

          {slots.length > 0 && (
            <ul className="slot-chips" aria-label="Added time slots">
              {slots.map((iso) => (
                <li key={iso} className="slot-chip">
                  <span>{formatDateTime(iso)}</span>
                  <button
                    type="button"
                    className="chip-remove"
                    aria-label={`Remove slot ${formatDateTime(iso)}`}
                    onClick={() => handleRemoveSlot(iso)}
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button type="submit" className="btn btn-primary">
            Publish Offer
          </button>
        </form>
      </div>

      <div className="card">
        <div className="section-header">
          <div>
            <h2>Bookings on My Offers</h2>
            <p className="muted">Sorted by start time. Mark Completed after the session starts to earn credits.</p>
          </div>
          <span className="count-pill">{mentorBookings.length} bookings</span>
        </div>

        {mentorBookings.length === 0 ? (
          <div className="empty-state">
            <p>No learners have booked your offers yet.</p>
          </div>
        ) : (
          <div className="sessions-list">
            {mentorBookings.map((booking) => {
              const titleText = getOfferTitle(booking.offerId);
              const learnerName = getMemberName(state, booking.learnerId);
              const hasStarted = nowMs >= new Date(booking.startTime).getTime();
              const canComplete = booking.status === 'Booked' && hasStarted;

              return (
                <article key={booking.id} className="session-card mentor-booking-item">
                  <div className="session-main">
                    <div className="session-top">
                      <code className="booking-id">{booking.id}</code>
                      <span className={`badge badge-status-${booking.status.toLowerCase()}`}>
                        {booking.status}
                      </span>
                    </div>
                    <h3>{titleText}</h3>
                    <dl className="session-details">
                      <div>
                        <dt>Learner</dt>
                        <dd>{learnerName}</dd>
                      </div>
                      <div>
                        <dt>Time</dt>
                        <dd>{formatTimeRange(booking.startTime, booking.duration)}</dd>
                      </div>
                      <div>
                        <dt>Payout</dt>
                        <dd>{booking.cost} cr</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="session-actions">
                    {booking.status === 'Booked' && (
                      <div className="action-stack">
                        <button
                          type="button"
                          className={`btn ${canComplete ? 'btn-primary' : 'btn-disabled'}`}
                          disabled={!canComplete}
                          onClick={() => onCompleteBooking(booking.id)}
                        >
                          Mark Completed
                        </button>
                        {!hasStarted && (
                          <small className="muted">Available after start time</small>
                        )}
                      </div>
                    )}
                    {booking.status === 'Completed' && (
                      <p className="text-success">
                        Completed (+{booking.cost} cr earned)
                      </p>
                    )}
                    {booking.status === 'Cancelled' && (
                      <p className="muted">Cancelled by learner</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
