import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_CREDITS,
  bookSession,
  cancelBooking,
  completeBooking,
  createOffer,
  createSeedState,
  getMemberBalance,
  getOfferStats,
  rateBooking,
} from '../src/logic/skillSwapEngine.js';

const NOW = new Date('2026-12-14T12:00:00.000Z');
const MIN = 60 * 1000;
const HOUR = 60 * MIN;

test('Seed data contains 12+ offers, required edge cases, and consistent ledger balances', () => {
  const state = createSeedState(NOW);
  assert.ok(state.offers.length >= 12);

  // Verify balance = 10 + sum(ledger) for all members
  for (const m of state.members) {
    const sum = state.ledger
      .filter((e) => e.memberId === m.id)
      .reduce((acc, e) => acc + e.amount, 0);
    assert.equal(getMemberBalance(state, m.id), INITIAL_CREDITS + sum);
  }

  // Booked session already started
  const startedBooked = state.bookings.find((b) => b.id === 'BK-1001');
  assert.equal(startedBooked.status, 'Booked');
  assert.ok(new Date(startedBooked.startTime).getTime() < NOW.getTime());

  // Booked session starting in 1h
  const oneHourBooked = state.bookings.find((b) => b.id === 'BK-1002');
  assert.equal(oneHourBooked.status, 'Booked');
  assert.equal(new Date(oneHourBooked.startTime).getTime() - NOW.getTime(), 1 * HOUR);

  // Booked session starting in 5h
  const fiveHourBooked = state.bookings.find((b) => b.id === 'BK-1003');
  assert.equal(fiveHourBooked.status, 'Booked');
  assert.equal(new Date(fiveHourBooked.startTime).getTime() - NOW.getTime(), 5 * HOUR);

  // Completed and unrated session
  const completedUnrated = state.bookings.find((b) => b.id === 'BK-1004');
  assert.equal(completedUnrated.status, 'Completed');
  assert.equal(completedUnrated.rating, null);

  // Fully booked offer
  const offer12 = state.offers.find((o) => o.id === 'offer-12');
  const stats12 = getOfferStats(state, offer12, NOW);
  assert.equal(stats12.isFullyBooked, true);
  assert.equal(stats12.openSlotCount, 0);
});

test('Booking rules: own offer, past slot, taken slot, max 3 active, overlap, insufficient credits, and success', () => {
  let state = createSeedState(NOW);

  // 1. Own offer blocked
  let res = bookSession(state, {
    learnerId: 'm1',
    offerId: 'offer-1',
    slotId: 's1-2',
    now: NOW,
  });
  assert.equal(res.ok, false);
  assert.match(res.error, /own offer/i);

  // 2. Past slot blocked
  res = bookSession(state, {
    learnerId: 'm3',
    offerId: 'offer-2',
    slotId: 's2-1',
    now: NOW,
  });
  assert.equal(res.ok, false);
  assert.match(res.error, /past/i);

  // 3. Taken slot blocked (m1 tries to book s12-1 which m2 already booked)
  res = bookSession(state, {
    learnerId: 'm1',
    offerId: 'offer-12',
    slotId: 's12-1',
    now: NOW,
  });
  assert.equal(res.ok, false);
  assert.match(res.error, /already taken/i);

  // 4. Overlap blocked: m1 has BK-1002 at NOW + 1h for 60 min (NOW+1h to NOW+2h)
  // Create an offer by m4 with a slot at NOW + 90 min
  const overlapOfferRes = createOffer(state, {
    mentorId: 'm4',
    title: 'Overlap Test Skill',
    category: 'Career',
    level: 'Beginner',
    duration: 30,
    cost: 1,
    slots: [new Date(NOW.getTime() + 90 * MIN).toISOString()],
    now: NOW,
  });
  assert.equal(overlapOfferRes.ok, true);
  state = overlapOfferRes.state;

  res = bookSession(state, {
    learnerId: 'm1',
    offerId: overlapOfferRes.offer.id,
    slotId: overlapOfferRes.offer.slots[0].id,
    now: NOW,
  });
  assert.equal(res.ok, false);
  assert.match(res.error, /overlaps/i);

  // 5. Max 3 active Booked sessions: m1 currently has 2 (BK-1002, BK-1003).
  // Book a 3rd valid one (offer-10, s10-1, cost 1) -> succeeds
  res = bookSession(state, {
    learnerId: 'm1',
    offerId: 'offer-10',
    slotId: 's10-1',
    now: NOW,
  });
  assert.equal(res.ok, true);
  state = res.state;
  assert.equal(getMemberBalance(state, 'm1'), 6); // 7 - 1 = 6

  // 4th booking for m1 -> blocked
  res = bookSession(state, {
    learnerId: 'm1',
    offerId: 'offer-10',
    slotId: 's10-2',
    now: NOW,
  });
  assert.equal(res.ok, false);
  assert.match(res.error, /3 Booked sessions/i);

  // 6. Insufficient credits: m4 has 5 credits (10 - 2 - 3 = 5).
  // Book offer-9 (cost 5) -> succeeds (balance becomes 0).
  res = bookSession(state, {
    learnerId: 'm4',
    offerId: 'offer-9',
    slotId: 's9-1',
    now: NOW,
  });
  assert.equal(res.ok, true);
  state = res.state;
  assert.equal(getMemberBalance(state, 'm4'), 0);

  // Now m4 has 0 credits, try booking offer-3 (cost 1) -> blocked
  res = bookSession(state, {
    learnerId: 'm4',
    offerId: 'offer-3',
    slotId: 's3-1',
    now: NOW,
  });
  assert.equal(res.ok, false);
  assert.match(res.error, /Not enough credits/i);
});

test('Cancellation rules: >=2h full refund, <2h floor(cost*0.5), frees slot, blocks non-Booked', () => {
  let state = createSeedState(NOW);
  const startBalM1 = getMemberBalance(state, 'm1'); // 7

  // BK-1002 starts in 1h, cost 4 -> 50% refund = 2
  let res = cancelBooking(state, { memberId: 'm1', bookingId: 'BK-1002', now: NOW });
  assert.equal(res.ok, true);
  assert.equal(res.refundAmount, 2);
  state = res.state;
  assert.equal(getMemberBalance(state, 'm1'), startBalM1 + 2);

  // Slot s4-1 should now be free again for m4 to book
  const rebook = bookSession(state, {
    learnerId: 'm4',
    offerId: 'offer-4',
    slotId: 's4-1',
    now: NOW,
  });
  assert.equal(rebook.ok, true);

  // BK-1003 starts in 5h, cost 2 -> full refund = 2
  res = cancelBooking(state, { memberId: 'm1', bookingId: 'BK-1003', now: NOW });
  assert.equal(res.ok, true);
  assert.equal(res.refundAmount, 2);
  state = res.state;

  // Cannot cancel already cancelled booking
  res = cancelBooking(state, { memberId: 'm1', bookingId: 'BK-1003', now: NOW });
  assert.equal(res.ok, false);

  // Cannot cancel Completed booking
  res = cancelBooking(state, { memberId: 'm3', bookingId: 'BK-1004', now: NOW });
  assert.equal(res.ok, false);
});

test('Completion rules: only Booked after start time, pays mentor, blocks Cancelled/future', () => {
  let state = createSeedState(NOW);
  const startBalM1 = getMemberBalance(state, 'm1'); // 7

  // Cannot complete future booking (BK-1002 is m2's offer, starts in 1h)
  let res = completeBooking(state, { mentorId: 'm2', bookingId: 'BK-1002', now: NOW });
  assert.equal(res.ok, false);
  assert.match(res.error, /before the session start time/i);

  // Can complete BK-1001 (m1's offer, already started, cost 3)
  res = completeBooking(state, { mentorId: 'm1', bookingId: 'BK-1001', now: NOW });
  assert.equal(res.ok, true);
  state = res.state;
  assert.equal(getMemberBalance(state, 'm1'), startBalM1 + 3);

  // Cannot complete Cancelled booking
  const cancelRes = cancelBooking(state, { memberId: 'm1', bookingId: 'BK-1002', now: NOW });
  state = cancelRes.state;
  res = completeBooking(state, { mentorId: 'm2', bookingId: 'BK-1002', now: NOW });
  assert.equal(res.ok, false);
  assert.match(res.error, /Cancelled sessions cannot be completed/i);
});

test('Rating rules: Completed session rated 1-5 once, updates offer average', () => {
  let state = createSeedState(NOW);

  // BK-1004 is Completed & unrated on offer-2
  const offer2Before = getOfferStats(
    state,
    state.offers.find((o) => o.id === 'offer-2'),
    NOW
  );
  assert.equal(offer2Before.averageRating, null);

  // Invalid rating rejected
  let res = rateBooking(state, { memberId: 'm3', bookingId: 'BK-1004', rating: 6 });
  assert.equal(res.ok, false);

  // Valid rating succeeds
  res = rateBooking(state, { memberId: 'm3', bookingId: 'BK-1004', rating: 4 });
  assert.equal(res.ok, true);
  state = res.state;

  const offer2After = getOfferStats(
    state,
    state.offers.find((o) => o.id === 'offer-2'),
    NOW
  );
  assert.equal(offer2After.averageRating, 4);
  assert.equal(offer2After.ratingCount, 1);

  // Cannot rate twice
  res = rateBooking(state, { memberId: 'm3', bookingId: 'BK-1004', rating: 5 });
  assert.equal(res.ok, false);
});

test('Create offer validation rejects invalid inputs and accepts valid future slots', () => {
  const state = createSeedState(NOW);

  // Empty title
  let res = createOffer(state, {
    mentorId: 'm1',
    title: '  ',
    category: 'Programming',
    level: 'Beginner',
    duration: 30,
    cost: 2,
    slots: [new Date(NOW.getTime() + 2 * HOUR).toISOString()],
    now: NOW,
  });
  assert.equal(res.ok, false);

  // Past slot
  res = createOffer(state, {
    mentorId: 'm1',
    title: 'Valid Title',
    category: 'Programming',
    level: 'Beginner',
    duration: 30,
    cost: 2,
    slots: [new Date(NOW.getTime() - 1 * HOUR).toISOString()],
    now: NOW,
  });
  assert.equal(res.ok, false);

  // Invalid cost
  res = createOffer(state, {
    mentorId: 'm1',
    title: 'Valid Title',
    category: 'Programming',
    level: 'Beginner',
    duration: 30,
    cost: 6,
    slots: [new Date(NOW.getTime() + 2 * HOUR).toISOString()],
    now: NOW,
  });
  assert.equal(res.ok, false);

  // Valid offer
  res = createOffer(state, {
    mentorId: 'm1',
    title: 'SQL Query Optimization',
    category: 'Programming',
    level: 'Intermediate',
    duration: 60,
    cost: 3,
    slots: [new Date(NOW.getTime() + 3 * HOUR).toISOString()],
    now: NOW,
  });
  assert.equal(res.ok, true);
  assert.equal(res.state.offers.length, state.offers.length + 1);
});
