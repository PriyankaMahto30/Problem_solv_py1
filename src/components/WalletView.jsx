import {
  INITIAL_CREDITS,
  getMemberBalance,
  getMemberName,
} from '../logic/skillSwapEngine';
import { formatDateTime } from '../utils/format';

export default function WalletView({ state, currentMemberId }) {
  const memberName = getMemberName(state, currentMemberId);
  const balance = getMemberBalance(state, currentMemberId);
  const entries = state.ledger
    .filter((entry) => entry.memberId === currentMemberId)
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const ledgerSum = entries.reduce((sum, e) => sum + e.amount, 0);

  return (
    <section aria-labelledby="wallet-heading">
      <div className="section-header">
        <div>
          <h2 id="wallet-heading">{memberName}&apos;s Time-Credit Wallet</h2>
          <p className="muted">
            Balance is always calculated as {INITIAL_CREDITS} starting credits + sum of ledger entries.
          </p>
        </div>
      </div>

      <div className="wallet-summary-grid">
        <div className="card stat-card">
          <span className="stat-label">Starting Credits</span>
          <strong className="stat-value">{INITIAL_CREDITS}</strong>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Ledger Net</span>
          <strong className={`stat-value ${ledgerSum >= 0 ? 'text-success' : 'text-danger'}`}>
            {ledgerSum >= 0 ? `+${ledgerSum}` : ledgerSum}
          </strong>
        </div>
        <div className="card stat-card stat-highlight">
          <span className="stat-label">Current Balance</span>
          <strong className="stat-value">{balance} credits</strong>
        </div>
      </div>

      <div className="card table-card">
        <h3>Credit Ledger</h3>
        {entries.length === 0 ? (
          <div className="empty-state">
            <p>No transactions yet. Book a session or teach a skill to see ledger entries here.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Booking ID</th>
                  <th className="align-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id}>
                    <td>{formatDateTime(entry.date)}</td>
                    <td>
                      <span className={`badge badge-ledger-${entry.type}`}>
                        {entry.type}
                      </span>
                    </td>
                    <td>
                      <code>{entry.bookingId}</code>
                    </td>
                    <td
                      className={`align-right amount-cell ${
                        entry.amount > 0 ? 'text-success' : entry.amount < 0 ? 'text-danger' : ''
                      }`}
                    >
                      {entry.amount > 0 ? `+${entry.amount}` : entry.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
