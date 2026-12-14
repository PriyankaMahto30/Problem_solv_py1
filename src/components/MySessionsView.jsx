import { useState } from 'react';
import { TWO_HOURS_MS, getMemberName } from '../logic/skillSwapEngine';
import { formatTimeRange } from '../utils/format';

export default function MySessionsView({
  state,
  currentMemberId,
  onCancel,
  onRate,
}) {
  const [ratingChoices, setRatingChoices] = useState({});
  const nowMs = Date.now();

  const myBookings = state.bookings
    .filter((b) => b.learnerId === currentMemberId)
    .slice()
    .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

  const getOfferTitle = (offerId) =>
    state.offers.find((o) => o.id === offerId)?.title || offerId;

  const getRatingChoice = (bookingId) => ratingChoices[bookingId] ?? 5;

  return (
    <section aria-labelledby="sessions-heading">
      <div className="section-header">
        <div>
          <h2 id="sessions-heading">My Booked &amp; Past Sessions</h2>
          <p className="muted">
            Cancel 2+ hours before start for a full refund, or within 2 hours for a 50% (floored) refund. Rate completed sessions once.
          </p>
        </div>
        <span className="count-pill">{myBookings.length} total</span>
      </div>

      {myBookings.length === 0 ? (
        <div className="empty-state">
          <p>You have not booked any sessions yet. Visit the Marketplace to book a skill exchange.</p>
        </div>
      ) : (
        <div className="sessions-list">
          {myBookings.map((booking) => {
            const title = getOfferTitle(booking.offerId);
            const mentorName = getMemberName(state, booking.mentorId);
            const msUntilStart = new Date(booking.startTime).getTime() - nowMs;
            const previewRefund =
              msUntilStart >= TWO_HOURS_MS
                ? booking.cost
                : Math.floor(booking.cost * 0.5);

            return (
              <article key={booking.id} className="card session-card">
                <div className="session-main">
                  <div className="session-top">
                    <code className="booking-id">{booking.id}</code>
                    <span className={`badge badge-status-${booking.status.toLowerCase()}`}>
                      {booking.status}
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <dl className="session-details">
                    <div>
                      <dt>Mentor</dt>
                      <dd>{mentorName}</dd>
                    </div>
                    <div>
                      <dt>Time</dt>
                      <dd>{formatTimeRange(booking.startTime, booking.duration)}</dd>
                    </div>
                    <div>
                      <dt>Credits</dt>
                      <dd>{booking.cost}</dd>
                    </div>
                  </dl>
                </div>

                <div className="session-actions">
                  {booking.status === 'Booked' && (
                    <div className="action-stack">
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => onCancel(booking.id)}
                      >
                        Cancel Session
                      </button>
                      <small className="muted">
                        Refund if cancelled now: {previewRefund} credit
                        {previewRefund === 1 ? '' : 's'}
                      </small>
                    </div>
                  )}

                  {booking.status === 'Cancelled' && (
                    <p className="muted">
                      Cancelled &bull; Refunded {booking.refundAmount ?? 0} credit
                      {(booking.refundAmount ?? 0) === 1 ? '' : 's'}
                    </p>
                  )}

                  {booking.status === 'Completed' && booking.rating == null && (
                    <div className="rate-box">
                      <label htmlFor={`rate-${booking.id}`}>Rate (1–5)</label>
                      <div className="rate-controls">
                        <select
                          id={`rate-${booking.id}`}
                          value={getRatingChoice(booking.id)}
                          onChange={(e) =>
                            setRatingChoices((prev) => ({
                              ...prev,
                              [booking.id]: Number(e.target.value),
                            }))
                          }
                        >
                          {[5, 4, 3, 2, 1].map((val) => (
                            <option key={val} value={val}>
                              {val} ★
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => onRate(booking.id, getRatingChoice(booking.id))}
                        >
                          Submit Rating
                        </button>
                      </div>
                    </div>
                  )}

                  {booking.status === 'Completed' && booking.rating != null && (
                    <p className="rated-badge">Rated: ★ {booking.rating}/5</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
