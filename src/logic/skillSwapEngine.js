export const STORAGE_KEY = 'skillswap_state_v1';
export const INITIAL_CREDITS = 10;
export const MAX_ACTIVE_BOOKINGS = 3;
export const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
export const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export const CATEGORIES = [
  'Programming',
  'Design',
  'Math & Stats',
  'Languages',
  'Music',
  'Career',
];

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
export const DURATIONS = [30, 60];

export const DEMO_MEMBERS = [
  { id: 'm1', name: 'Aarav Sharma', major: 'Computer Science' },
  { id: 'm2', name: 'Priya Nair', major: 'Interaction Design' },
  { id: 'm3', name: 'Rohan Verma', major: 'Applied Mathematics' },
  { id: 'm4', name: 'Meera Iyer', major: 'Economics & Music' },
];

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

function addMs(baseDate, ms) {
  return new Date(baseDate.getTime() + ms).toISOString();
}

/**
 * Generates fresh seed data relative to `now`.
 */
export function createSeedState(now = new Date()) {
  const offers = [
    {
      id: 'offer-1',
      title: 'React Hooks & State Patterns',
      mentorId: 'm1',
      category: 'Programming',
      level: 'Intermediate',
      duration: 60,
      cost: 3,
      slots: [
        { id: 's1-1', startTime: addMs(now, -30 * MINUTE_MS) }, // already started (for BK-1001)
        { id: 's1-2', startTime: addMs(now, 1 * DAY_MS + 2 * HOUR_MS) },
        { id: 's1-3', startTime: addMs(now, 3 * DAY_MS) },
      ],
    },
    {
      id: 'offer-2',
      title: 'Python Data Structures Crash Course',
      mentorId: 'm1',
      category: 'Programming',
      level: 'Beginner',
      duration: 60,
      cost: 3,
      slots: [
        { id: 's2-1', startTime: addMs(now, -2 * DAY_MS) }, // completed unrated (BK-1004)
        { id: 's2-2', startTime: addMs(now, 2 * DAY_MS + 4 * HOUR_MS) },
        { id: 's2-3', startTime: addMs(now, 5 * DAY_MS) },
      ],
    },
    {
      id: 'offer-3',
      title: 'Git & GitHub Team Workflows',
      mentorId: 'm1',
      category: 'Programming',
      level: 'Beginner',
      duration: 30,
      cost: 1,
      slots: [
        { id: 's3-1', startTime: addMs(now, 1 * DAY_MS + 5 * HOUR_MS) },
        { id: 's3-2', startTime: addMs(now, 4 * DAY_MS + 2 * HOUR_MS) },
      ],
    },
    {
      id: 'offer-4',
      title: 'Figma Auto-Layout & Components',
      mentorId: 'm2',
      category: 'Design',
      level: 'Intermediate',
      duration: 60,
      cost: 4,
      slots: [
        { id: 's4-1', startTime: addMs(now, 1 * HOUR_MS) }, // starts in 1h (50% refund test, BK-1002)
        { id: 's4-2', startTime: addMs(now, 2 * DAY_MS + 1 * HOUR_MS) },
        { id: 's4-3', startTime: addMs(now, 6 * DAY_MS) },
      ],
    },
    {
      id: 'offer-5',
      title: 'UI Color & Typography Fundamentals',
      mentorId: 'm2',
      category: 'Design',
      level: 'Beginner',
      duration: 30,
      cost: 2,
      slots: [
        { id: 's5-1', startTime: addMs(now, -3 * DAY_MS) }, // completed & rated (BK-1007)
        { id: 's5-2', startTime: addMs(now, 1 * DAY_MS + 3 * HOUR_MS) },
        { id: 's5-3', startTime: addMs(now, 4 * DAY_MS) },
      ],
    },
    {
      id: 'offer-6',
      title: 'Portfolio Case Study Critique',
      mentorId: 'm2',
      category: 'Career',
      level: 'Advanced',
      duration: 60,
      cost: 5,
      slots: [
        { id: 's6-1', startTime: addMs(now, 3 * DAY_MS + 3 * HOUR_MS) },
        { id: 's6-2', startTime: addMs(now, 5 * DAY_MS + 4 * HOUR_MS) },
      ],
    },
    {
      id: 'offer-7',
      title: 'Linear Algebra Intuition for ML',
      mentorId: 'm3',
      category: 'Math & Stats',
      level: 'Intermediate',
      duration: 30,
      cost: 2,
      slots: [
        { id: 's7-1', startTime: addMs(now, 5 * HOUR_MS) }, // starts in 5h (full refund test, BK-1003)
        { id: 's7-2', startTime: addMs(now, 2 * DAY_MS + 6 * HOUR_MS) },
        { id: 's7-3', startTime: addMs(now, 4 * DAY_MS + 5 * HOUR_MS) },
      ],
    },
    {
      id: 'offer-8',
      title: 'Probability & Bayes Theorem Prep',
      mentorId: 'm3',
      category: 'Math & Stats',
      level: 'Beginner',
      duration: 60,
      cost: 3,
      slots: [
        { id: 's8-1', startTime: addMs(now, -4 * DAY_MS) }, // completed & rated (BK-1008)
        { id: 's8-2', startTime: addMs(now, 1 * DAY_MS + 6 * HOUR_MS) },
      ],
    },
    {
      id: 'offer-9',
      title: 'Dynamic Programming Problem Solving',
      mentorId: 'm3',
      category: 'Programming',
      level: 'Advanced',
      duration: 60,
      cost: 5,
      slots: [
        { id: 's9-1', startTime: addMs(now, 2 * DAY_MS + 2 * HOUR_MS) },
        { id: 's9-2', startTime: addMs(now, 6 * DAY_MS + 2 * HOUR_MS) },
      ],
    },
    {
      id: 'offer-10',
      title: 'Conversational Spanish Practice',
      mentorId: 'm4',
      category: 'Languages',
      level: 'Beginner',
      duration: 30,
      cost: 1,
      slots: [
        { id: 's10-1', startTime: addMs(now, 1 * DAY_MS + 1 * HOUR_MS) },
        { id: 's10-2', startTime: addMs(now, 3 * DAY_MS + 5 * HOUR_MS) },
      ],
    },
    {
      id: 'offer-11',
      title: 'Acoustic Guitar Fingerpicking Basics',
      mentorId: 'm4',
      category: 'Music',
      level: 'Beginner',
      duration: 30,
      cost: 2,
      slots: [
        { id: 's11-1', startTime: addMs(now, 2 * DAY_MS + 5 * HOUR_MS) },
        { id: 's11-2', startTime: addMs(now, 5 * DAY_MS + 1 * HOUR_MS) },
      ],
    },
    {
      id: 'offer-12',
      title: 'Technical Interview Mock & Feedback',
      mentorId: 'm4',
      category: 'Career',
      level: 'Intermediate',
      duration: 60,
      cost: 2,
      // Fully booked offer: both future slots are booked
      slots: [
        { id: 's12-1', startTime: addMs(now, 1 * DAY_MS + 4 * HOUR_MS) }, // BK-1005
        { id: 's12-2', startTime: addMs(now, 3 * DAY_MS + 2 * HOUR_MS) }, // BK-1006
      ],
    },
  ];

  const bookings = [
    // 1. Booked session that already started (to test Mark Completed)
    {
      id: 'BK-1001',
      offerId: 'offer-1',
      slotId: 's1-1',
      learnerId: 'm2',
      mentorId: 'm1',
      startTime: offers[0].slots[0].startTime,
      duration: 60,
      cost: 3,
      status: 'Booked',
      createdAt: addMs(now, -1 * DAY_MS),
      rating: null,
    },
    // 2. Booked session starting in 1 hour (50% refund on cancel)
    {
      id: 'BK-1002',
      offerId: 'offer-4',
      slotId: 's4-1',
      learnerId: 'm1',
      mentorId: 'm2',
      startTime: offers[3].slots[0].startTime,
      duration: 60,
      cost: 4,
      status: 'Booked',
      createdAt: addMs(now, -12 * HOUR_MS),
      rating: null,
    },
    // 3. Booked session starting in 5 hours (full refund on cancel)
    {
      id: 'BK-1003',
      offerId: 'offer-7',
      slotId: 's7-1',
      learnerId: 'm1',
      mentorId: 'm3',
      startTime: offers[6].slots[0].startTime,
      duration: 30,
      cost: 2,
      status: 'Booked',
      createdAt: addMs(now, -10 * HOUR_MS),
      rating: null,
    },
    // 4. Completed and unrated session
    {
      id: 'BK-1004',
      offerId: 'offer-2',
      slotId: 's2-1',
      learnerId: 'm3',
      mentorId: 'm1',
      startTime: offers[1].slots[0].startTime,
      duration: 60,
      cost: 3,
      status: 'Completed',
      createdAt: addMs(now, -3 * DAY_MS),
      completedAt: addMs(now, -2 * DAY_MS + 1 * HOUR_MS),
      rating: null,
    },
    // 5 & 6. Bookings filling offer-12 completely
    {
      id: 'BK-1005',
      offerId: 'offer-12',
      slotId: 's12-1',
      learnerId: 'm2',
      mentorId: 'm4',
      startTime: offers[11].slots[0].startTime,
      duration: 60,
      cost: 2,
      status: 'Booked',
      createdAt: addMs(now, -8 * HOUR_MS),
      rating: null,
    },
    {
      id: 'BK-1006',
      offerId: 'offer-12',
      slotId: 's12-2',
      learnerId: 'm3',
      mentorId: 'm4',
      startTime: offers[11].slots[1].startTime,
      duration: 60,
      cost: 2,
      status: 'Booked',
      createdAt: addMs(now, -6 * HOUR_MS),
      rating: null,
    },
    // 7 & 8. Completed & rated sessions so Marketplace has initial ratings
    {
      id: 'BK-1007',
      offerId: 'offer-5',
      slotId: 's5-1',
      learnerId: 'm4',
      mentorId: 'm2',
      startTime: offers[4].slots[0].startTime,
      duration: 30,
      cost: 2,
      status: 'Completed',
      createdAt: addMs(now, -4 * DAY_MS),
      completedAt: addMs(now, -3 * DAY_MS + 1 * HOUR_MS),
      rating: 5,
    },
    {
      id: 'BK-1008',
      offerId: 'offer-8',
      slotId: 's8-1',
      learnerId: 'm4',
      mentorId: 'm3',
      startTime: offers[7].slots[0].startTime,
      duration: 60,
      cost: 3,
      status: 'Completed',
      createdAt: addMs(now, -5 * DAY_MS),
      completedAt: addMs(now, -4 * DAY_MS + 1 * HOUR_MS),
      rating: 4,
    },
  ];

  // Ledger entries matching every booking and completed earning above
  const ledger = [
    {
      id: 'LED-1',
      memberId: 'm2',
      date: bookings[0].createdAt,
      amount: -3,
      type: 'booking',
      bookingId: 'BK-1001',
    },
    {
      id: 'LED-2',
      memberId: 'm1',
      date: bookings[1].createdAt,
      amount: -4,
      type: 'booking',
      bookingId: 'BK-1002',
    },
    {
      id: 'LED-3',
      memberId: 'm1',
      date: bookings[2].createdAt,
      amount: -2,
      type: 'booking',
      bookingId: 'BK-1003',
    },
    {
      id: 'LED-4',
      memberId: 'm3',
      date: bookings[3].createdAt,
      amount: -3,
      type: 'booking',
      bookingId: 'BK-1004',
    },
    {
      id: 'LED-5',
      memberId: 'm1',
      date: bookings[3].completedAt,
      amount: 3,
      type: 'earning',
      bookingId: 'BK-1004',
    },
    {
      id: 'LED-6',
      memberId: 'm2',
      date: bookings[4].createdAt,
      amount: -2,
      type: 'booking',
      bookingId: 'BK-1005',
    },
    {
      id: 'LED-7',
      memberId: 'm3',
      date: bookings[5].createdAt,
      amount: -2,
      type: 'booking',
      bookingId: 'BK-1006',
    },
    {
      id: 'LED-8',
      memberId: 'm4',
      date: bookings[6].createdAt,
      amount: -2,
      type: 'booking',
      bookingId: 'BK-1007',
    },
    {
      id: 'LED-9',
      memberId: 'm2',
      date: bookings[6].completedAt,
      amount: 2,
      type: 'earning',
      bookingId: 'BK-1007',
    },
    {
      id: 'LED-10',
      memberId: 'm4',
      date: bookings[7].createdAt,
      amount: -3,
      type: 'booking',
      bookingId: 'BK-1008',
    },
    {
      id: 'LED-11',
      memberId: 'm3',
      date: bookings[7].completedAt,
      amount: 3,
      type: 'earning',
      bookingId: 'BK-1008',
    },
  ];

  return {
    members: DEMO_MEMBERS,
    offers,
    bookings,
    ledger,
    nextBookingNumber: 1009,
    nextOfferNumber: 13,
    nextLedgerNumber: 12,
  };
}

export function loadState(now = new Date()) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.offers) && Array.isArray(parsed.bookings) && Array.isArray(parsed.ledger)) {
        return parsed;
      }
    }
  } catch {
    // Fall back to fresh seed state if storage is unavailable or corrupted
  }
  const seed = createSeedState(now);
  saveState(seed);
  return seed;
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function resetState(now = new Date()) {
  const seed = createSeedState(now);
  saveState(seed);
  return seed;
}

/**
 * Balance is always calculated as 10 + sum of ledger entries, never stored separately.
 */
export function getMemberBalance(state, memberId) {
  const ledgerSum = state.ledger
    .filter((entry) => entry.memberId === memberId)
    .reduce((sum, entry) => sum + entry.amount, 0);
  return INITIAL_CREDITS + ledgerSum;
}

export function getMemberName(state, memberId) {
  const member = (state.members || DEMO_MEMBERS).find((m) => m.id === memberId);
  return member ? member.name : memberId;
}

export function isSlotTaken(state, offerId, slotId) {
  return state.bookings.some(
    (b) =>
      b.offerId === offerId &&
      b.slotId === slotId &&
      (b.status === 'Booked' || b.status === 'Completed')
  );
}

export function getOfferStats(state, offer, now = new Date()) {
  const nowMs = now.getTime();
  const maxMs = nowMs + SEVEN_DAYS_MS;

  const ratedBookings = state.bookings.filter(
    (b) => b.offerId === offer.id && b.status === 'Completed' && typeof b.rating === 'number'
  );
  const ratingCount = ratedBookings.length;
  const averageRating =
    ratingCount > 0
      ? ratedBookings.reduce((sum, b) => sum + b.rating, 0) / ratingCount
      : null;

  const openSlots = offer.slots.filter((slot) => {
    const slotMs = new Date(slot.startTime).getTime();
    return slotMs > nowMs && slotMs <= maxMs && !isSlotTaken(state, offer.id, slot.id);
  });

  return {
    averageRating,
    ratingCount,
    openSlots,
    openSlotCount: openSlots.length,
    isFullyBooked: openSlots.length === 0,
  };
}

function intervalsOverlap(startA, durationAMin, startB, durationBMin) {
  const a0 = new Date(startA).getTime();
  const a1 = a0 + durationAMin * MINUTE_MS;
  const b0 = new Date(startB).getTime();
  const b1 = b0 + durationBMin * MINUTE_MS;
  return a0 < b1 && b0 < a1;
}

/**
 * Book a session slot.
 */
export function bookSession(state, { learnerId, offerId, slotId, now = new Date() }) {
  if (!learnerId || !offerId || !slotId) {
    return { ok: false, error: 'Missing learner, offer, or time slot selection.' };
  }

  const learner = (state.members || DEMO_MEMBERS).find((m) => m.id === learnerId);
  if (!learner) {
    return { ok: false, error: 'Selected member does not exist.' };
  }

  const offer = state.offers.find((o) => o.id === offerId);
  if (!offer) {
    return { ok: false, error: 'Selected offer was not found.' };
  }

  if (offer.mentorId === learnerId) {
    return { ok: false, error: 'You cannot book your own offer.' };
  }

  const slot = offer.slots.find((s) => s.id === slotId);
  if (!slot) {
    return { ok: false, error: 'Selected time slot was not found.' };
  }

  const slotMs = new Date(slot.startTime).getTime();
  if (Number.isNaN(slotMs) || slotMs <= now.getTime()) {
    return { ok: false, error: 'This time slot is in the past and cannot be booked.' };
  }

  if (isSlotTaken(state, offer.id, slot.id)) {
    return { ok: false, error: 'This time slot is already taken.' };
  }

  const activeLearnerBookings = state.bookings.filter(
    (b) => b.learnerId === learnerId && b.status === 'Booked'
  );

  if (activeLearnerBookings.length >= MAX_ACTIVE_BOOKINGS) {
    return {
      ok: false,
      error: `You already have ${MAX_ACTIVE_BOOKINGS} Booked sessions. Complete or cancel one before booking another.`,
    };
  }

  const overlapping = activeLearnerBookings.find((b) =>
    intervalsOverlap(b.startTime, b.duration, slot.startTime, offer.duration)
  );
  if (overlapping) {
    return {
      ok: false,
      error: `Time overlaps with your existing Booked session (${overlapping.id}).`,
    };
  }

  const balance = getMemberBalance(state, learnerId);
  if (balance < offer.cost) {
    return {
      ok: false,
      error: `Not enough credits. This session costs ${offer.cost} credits, but you only have ${balance}.`,
    };
  }

  const bookingId = `BK-${state.nextBookingNumber}`;
  const ledgerId = `LED-${state.nextLedgerNumber}`;
  const nowIso = now.toISOString();

  const newBooking = {
    id: bookingId,
    offerId: offer.id,
    slotId: slot.id,
    learnerId,
    mentorId: offer.mentorId,
    startTime: slot.startTime,
    duration: offer.duration,
    cost: offer.cost,
    status: 'Booked',
    createdAt: nowIso,
    rating: null,
  };

  const newLedgerEntry = {
    id: ledgerId,
    memberId: learnerId,
    date: nowIso,
    amount: -offer.cost,
    type: 'booking',
    bookingId,
  };

  const nextState = {
    ...state,
    bookings: [...state.bookings, newBooking],
    ledger: [...state.ledger, newLedgerEntry],
    nextBookingNumber: state.nextBookingNumber + 1,
    nextLedgerNumber: state.nextLedgerNumber + 1,
  };

  return {
    ok: true,
    state: nextState,
    booking: newBooking,
    message: `Booked "${offer.title}"! Booking ID: ${bookingId} (${offer.cost} credits deducted).`,
  };
}

/**
 * Cancel a Booked session.
 * >= 2 hours before start: full refund.
 * < 2 hours before start: Math.floor(cost * 0.5).
 */
export function cancelBooking(state, { memberId, bookingId, now = new Date() }) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) {
    return { ok: false, error: 'Booking not found.' };
  }

  if (booking.learnerId !== memberId) {
    return { ok: false, error: 'You can only cancel your own bookings.' };
  }

  if (booking.status !== 'Booked') {
    return { ok: false, error: `Only Booked sessions can be cancelled (current status: ${booking.status}).` };
  }

  const msUntilStart = new Date(booking.startTime).getTime() - now.getTime();
  const isFullRefund = msUntilStart >= TWO_HOURS_MS;
  const refundAmount = isFullRefund ? booking.cost : Math.floor(booking.cost * 0.5);
  const nowIso = now.toISOString();
  const ledgerId = `LED-${state.nextLedgerNumber}`;

  const updatedBookings = state.bookings.map((b) =>
    b.id === bookingId
      ? { ...b, status: 'Cancelled', cancelledAt: nowIso, refundAmount }
      : b
  );

  const refundEntry = {
    id: ledgerId,
    memberId,
    date: nowIso,
    amount: refundAmount,
    type: 'refund',
    bookingId,
  };

  const nextState = {
    ...state,
    bookings: updatedBookings,
    ledger: [...state.ledger, refundEntry],
    nextLedgerNumber: state.nextLedgerNumber + 1,
  };

  return {
    ok: true,
    state: nextState,
    refundAmount,
    message: `Booking ${bookingId} cancelled. ${
      isFullRefund ? 'Full' : 'Late (< 2h)'
    } refund of ${refundAmount} credit${refundAmount === 1 ? '' : 's'} issued and slot freed.`,
  };
}

/**
 * Mark a Booked session as Completed (mentor only, after start time).
 * Mentor receives credits with an earning ledger entry.
 */
export function completeBooking(state, { mentorId, bookingId, now = new Date() }) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) {
    return { ok: false, error: 'Booking not found.' };
  }

  if (booking.mentorId !== mentorId) {
    return { ok: false, error: 'Only the offer mentor can mark this session completed.' };
  }

  if (booking.status === 'Cancelled') {
    return { ok: false, error: 'Cancelled sessions cannot be completed.' };
  }

  if (booking.status === 'Completed') {
    return { ok: false, error: 'This session is already marked Completed.' };
  }

  if (booking.status !== 'Booked') {
    return { ok: false, error: 'Only Booked sessions can be completed.' };
  }

  const startMs = new Date(booking.startTime).getTime();
  if (now.getTime() < startMs) {
    return { ok: false, error: 'Cannot mark completed before the session start time.' };
  }

  const nowIso = now.toISOString();
  const ledgerId = `LED-${state.nextLedgerNumber}`;

  const updatedBookings = state.bookings.map((b) =>
    b.id === bookingId ? { ...b, status: 'Completed', completedAt: nowIso } : b
  );

  const earningEntry = {
    id: ledgerId,
    memberId: mentorId,
    date: nowIso,
    amount: booking.cost,
    type: 'earning',
    bookingId,
  };

  const nextState = {
    ...state,
    bookings: updatedBookings,
    ledger: [...state.ledger, earningEntry],
    nextLedgerNumber: state.nextLedgerNumber + 1,
  };

  return {
    ok: true,
    state: nextState,
    message: `Booking ${bookingId} marked Completed. You earned ${booking.cost} credit${booking.cost === 1 ? '' : 's'}.`,
  };
}

/**
 * Rate a Completed session 1-5 exactly once.
 */
export function rateBooking(state, { memberId, bookingId, rating }) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) {
    return { ok: false, error: 'Booking not found.' };
  }

  if (booking.learnerId !== memberId) {
    return { ok: false, error: 'You can only rate sessions you booked.' };
  }

  if (booking.status !== 'Completed') {
    return { ok: false, error: 'Only Completed sessions can be rated.' };
  }

  if (booking.rating !== null && booking.rating !== undefined) {
    return { ok: false, error: 'You have already rated this session.' };
  }

  const numericRating = Number(rating);
  if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
    return { ok: false, error: 'Rating must be a whole number between 1 and 5.' };
  }

  const updatedBookings = state.bookings.map((b) =>
    b.id === bookingId ? { ...b, rating: numericRating } : b
  );

  const nextState = {
    ...state,
    bookings: updatedBookings,
  };

  return {
    ok: true,
    state: nextState,
    message: `Submitted ${numericRating}/5 rating for ${bookingId}.`,
  };
}

/**
 * Create a new mentor offer with validation.
 */
export function createOffer(
  state,
  { mentorId, title, category, level, duration, cost, slots, now = new Date() }
) {
  const mentor = (state.members || DEMO_MEMBERS).find((m) => m.id === mentorId);
  if (!mentor) {
    return { ok: false, error: 'Invalid mentor selected.' };
  }

  const trimmedTitle = typeof title === 'string' ? title.trim() : '';
  if (trimmedTitle.length < 3) {
    return { ok: false, error: 'Offer title must be at least 3 characters.' };
  }

  if (!CATEGORIES.includes(category)) {
    return { ok: false, error: 'Please choose a valid category.' };
  }

  if (!LEVELS.includes(level)) {
    return { ok: false, error: 'Please choose a valid level (Beginner, Intermediate, or Advanced).' };
  }

  const numDuration = Number(duration);
  if (!DURATIONS.includes(numDuration)) {
    return { ok: false, error: 'Duration must be 30 or 60 minutes.' };
  }

  const numCost = Number(cost);
  if (!Number.isInteger(numCost) || numCost < 1 || numCost > 5) {
    return { ok: false, error: 'Cost must be a whole number between 1 and 5 credits.' };
  }

  if (!Array.isArray(slots) || slots.length === 0) {
    return { ok: false, error: 'Add at least one future time slot.' };
  }

  const nowMs = now.getTime();
  const maxMs = nowMs + SEVEN_DAYS_MS;
  const seenTimes = new Set();
  const parsedSlots = [];

  for (let i = 0; i < slots.length; i += 1) {
    const rawSlot = slots[i];
    const dateObj = new Date(rawSlot);
    const ms = dateObj.getTime();
    if (Number.isNaN(ms)) {
      return { ok: false, error: `Time slot #${i + 1} is not a valid date/time.` };
    }
    if (ms <= nowMs) {
      return { ok: false, error: `Time slot #${i + 1} must be in the future.` };
    }
    if (ms > maxMs) {
      return { ok: false, error: `Time slot #${i + 1} must be within the next 7 days.` };
    }
    const iso = dateObj.toISOString();
    if (seenTimes.has(iso)) {
      return { ok: false, error: 'Duplicate time slots are not allowed on the same offer.' };
    }
    seenTimes.add(iso);
    parsedSlots.push({
      id: `s${state.nextOfferNumber}-${i + 1}`,
      startTime: iso,
    });
  }

  parsedSlots.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  const offerId = `offer-${state.nextOfferNumber}`;
  const newOffer = {
    id: offerId,
    title: trimmedTitle,
    mentorId,
    category,
    level,
    duration: numDuration,
    cost: numCost,
    slots: parsedSlots,
  };

  const nextState = {
    ...state,
    offers: [newOffer, ...state.offers],
    nextOfferNumber: state.nextOfferNumber + 1,
  };

  return {
    ok: true,
    state: nextState,
    offer: newOffer,
    message: `Created offer "${trimmedTitle}" with ${parsedSlots.length} open slot${parsedSlots.length === 1 ? '' : 's'}.`,
  };
}
