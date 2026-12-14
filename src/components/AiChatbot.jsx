import { useEffect, useRef, useState } from 'react';
import {
  getMemberBalance,
  getMemberName,
  getOfferStats,
} from '../logic/skillSwapEngine';

const QUICK_PROMPTS = [
  "What's my balance?",
  'Recommend a session',
  'How do refunds work?',
  'Give me a study tip',
  'Calculate 18 * 24',
];

function safeEvalArithmetic(expr) {
  const cleaned = expr.replace(/\s+/g, '');
  if (!/^[0-9+\-*/().]+$/.test(cleaned)) return null;
  try {
    // Simple recursive-descent / Function-free token evaluator
    const tokens = cleaned.match(/(\d+(?:\.\d+)?|[+\-*/()])/g);
    if (!tokens) return null;
    let pos = 0;

    function parseExpr() {
      let left = parseTerm();
      while (tokens[pos] === '+' || tokens[pos] === '-') {
        const op = tokens[pos++];
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parseFactor();
      while (tokens[pos] === '*' || tokens[pos] === '/') {
        const op = tokens[pos++];
        const right = parseFactor();
        if (op === '/' && right === 0) throw new Error('Division by zero');
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }

    function parseFactor() {
      const tok = tokens[pos];
      if (tok === '(') {
        pos++;
        const val = parseExpr();
        if (tokens[pos] !== ')') throw new Error('Mismatched parens');
        pos++;
        return val;
      }
      if (tok === '-') {
        pos++;
        return -parseFactor();
      }
      pos++;
      const num = Number(tok);
      if (Number.isNaN(num)) throw new Error('Invalid number');
      return num;
    }

    const result = parseExpr();
    if (pos !== tokens.length || !Number.isFinite(result)) return null;
    return Number.isInteger(result) ? result : Number(result.toFixed(4));
  } catch {
    return null;
  }
}

function generateReply(query, { state, currentMemberId }) {
  const q = query.trim();
  const lower = q.toLowerCase();
  const memberName = getMemberName(state, currentMemberId);
  const balance = getMemberBalance(state, currentMemberId);
  const myActiveBookings = state.bookings.filter(
    (b) => b.learnerId === currentMemberId && b.status === 'Booked'
  );

  // 1. Greetings
  if (/^(hi|hello|hey|yo|good morning|good afternoon|good evening)\b/i.test(lower)) {
    return `Hi ${memberName}! You currently have ${balance} time credits and ${myActiveBookings.length} active Booked session(s). Ask me about SkillSwap, general coding/study topics, math calculations, or anything else!`;
  }

  // 2. Math calculation
  const mathMatch = q.match(/(?:calculate|calc|what is|solve)?\s*([0-9+\-*/().\s]{3,})\??$/i);
  if (mathMatch && /[+\-*/]/.test(mathMatch[1])) {
    const val = safeEvalArithmetic(mathMatch[1]);
    if (val !== null) {
      return `The answer to ${mathMatch[1].trim()} is **${val}**.`;
    }
  }

  // 3. Time / Date
  if (/\b(time|date|day|today)\b/i.test(lower) && !/\b(slot|time credit|refund)\b/i.test(lower)) {
    const now = new Date();
    return `Today is ${now.toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })}, and the current local time is ${now.toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
    })}.`;
  }

  // 4. SkillSwap Balance & Wallet
  if (/\b(balance|credit|credits|wallet|how much)\b/i.test(lower)) {
    return `${memberName}, your current balance is **${balance} credits** (10 starting credits + ledger net). You have ${myActiveBookings.length}/3 active Booked sessions.`;
  }

  // 5. Recommendations from live Marketplace
  if (/\b(recommend|suggest|best|book|course|offer|learn|session)\b/i.test(lower)) {
    const now = new Date();
    const open = state.offers
      .filter((o) => o.mentorId !== currentMemberId)
      .map((o) => ({ offer: o, stats: getOfferStats(state, o, now) }))
      .filter((item) => !item.stats.isFullyBooked && item.offer.cost <= balance)
      .sort((a, b) => (b.stats.averageRating ?? 0) - (a.stats.averageRating ?? 0));

    if (open.length === 0) {
      return `No affordable open offers are currently available for your ${balance} credit(s). You can earn more credits by publishing an offer on Mentor Desk and completing sessions!`;
    }
    const top = open.slice(0, 3);
    const list = top
      .map(
        ({ offer, stats }) =>
          `• "${offer.title}" by ${getMemberName(state, offer.mentorId)} (${offer.cost} cr, ${stats.openSlotCount} open slot${stats.openSlotCount === 1 ? '' : 's'})`
      )
      .join('\n');
    return `Here are top open sessions within your ${balance}-credit budget:\n${list}`;
  }

  // 6. Refund & Cancellation rules
  if (/\b(refund|cancel|cancellation)\b/i.test(lower)) {
    return `Only Booked sessions can be cancelled:\n• **2+ hours before start**: 100% full credit refund.\n• **Under 2 hours before start**: 50% floored refund (Math.floor(cost * 0.5)).\nCancelling also frees the time slot immediately.`;
  }

  // 7. Mentor / Earning rules
  if (/\b(mentor|earn|complete|payout|teach)\b/i.test(lower)) {
    return `To earn credits, create an offer on **Mentor Desk** with at least one future slot (within 7 days). Once a learner books and the session start time passes, click **Mark Completed** to receive the credits in your ledger.`;
  }

  // 8. General knowledge topics
  if (/\b(react|hook|usestate|frontend|javascript|js)\b/i.test(lower)) {
    return `React builds UIs out of reusable components. Hooks like \`useState\` manage local state and \`useEffect\` synchronizes with external systems (like localStorage or event listeners). Need help with a specific React concept?`;
  }

  if (/\b(python|algorithm|data structure|dp|dynamic programming|sql)\b/i.test(lower)) {
    return `For algorithms and Python/SQL mastery, break problems into: 1) clarify inputs/constraints, 2) write a brute-force baseline, and 3) optimize with hash maps, two pointers, or dynamic programming. Check the Programming category on Marketplace for peer sessions!`;
  }

  if (/\b(study|focus|productivity|learn fast|pomodoro|tip)\b/i.test(lower)) {
    return `Try the **Active Recall + Pomodoro** combo: study with zero distractions for 25 minutes, close your notes, and write down everything you remember for 5 minutes. Teaching a peer on SkillSwap is also one of the fastest ways to lock in knowledge!`;
  }

  if (/\b(design|figma|ui|ux|color|typography)\b/i.test(lower)) {
    return `Good UI design relies on hierarchy, generous whitespace, 4.5:1+ text contrast, and consistent spacing scales (like 4px/8px). Try pairing a clean sans-serif body font with an expressive display serif for headings!`;
  }

  if (/\b(joke|fun fact|bored)\b/i.test(lower)) {
    return `Why do programmers prefer dark mode? Because light attracts bugs! 🐛`;
  }

  if (/\b(who are you|what can you do|help)\b/i.test(lower)) {
    return `I'm the SkillSwap AI Assistant! I can check your live credit balance, recommend open sessions, explain SkillSwap rules, solve math expressions (e.g. "18 * 24"), and answer general questions about coding, design, study habits, and more.`;
  }

  // 9. Helpful general fallback
  return `Great question about "${q}"! While I'm running locally in your browser without a cloud LLM, I can help you with SkillSwap balances & recommendations, math calculations, current time/date, study strategies, coding, design, and career tips. Try asking one of the quick prompts below!`;
}

export default function AiChatbot({ state, currentMemberId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'bot',
      text: 'Hi! I am SkillSwap AI. Ask me general questions, math calculations, study tips, or anything about your credits & sessions.',
    },
  ]);

  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const replyText = generateReply(trimmed, { state, currentMemberId });
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: 'bot',
          text: replyText,
        },
      ]);
      setIsTyping(false);
    }, 320);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="chatbot-root">
      {isOpen && (
        <aside className="chatbot-panel" aria-label="SkillSwap AI Chatbot">
          <div className="chatbot-header">
            <div className="chatbot-title">
              <span className="live-dot" aria-hidden="true" />
              <div>
                <strong>SkillSwap AI</strong>
                <small>General &amp; App Assistant</small>
              </div>
            </div>
            <div className="chatbot-header-actions">
              <button
                type="button"
                className="chatbot-icon-btn"
                title="Clear conversation"
                onClick={() =>
                  setMessages([
                    {
                      id: 'reset',
                      role: 'bot',
                      text: 'Chat cleared! How can I help you today?',
                    },
                  ])
                }
              >
                ↺
              </button>
              <button
                type="button"
                className="chatbot-icon-btn"
                aria-label="Close AI Chatbot"
                onClick={() => setIsOpen(false)}
              >
                &times;
              </button>
            </div>
          </div>

          <div className="chatbot-messages" ref={bodyRef}>
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-bubble ${msg.role}`}>
                {msg.text.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            ))}
            {isTyping && (
              <div className="chat-bubble bot typing-dots" aria-label="AI is typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          <div className="chatbot-chips">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="chatbot-chip"
                onClick={() => sendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form className="chatbot-input-row" onSubmit={handleSubmit}>
            <label htmlFor="chatbot-input" className="sr-only">
              Ask SkillSwap AI
            </label>
            <input
              id="chatbot-input"
              type="text"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Send
            </button>
          </form>
        </aside>
      )}

      <button
        type="button"
        className="chatbot-launcher"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="live-dot" aria-hidden="true" />
        <span>{isOpen ? 'Close AI Chat' : 'Ask SkillSwap AI'}</span>
      </button>
    </div>
  );
}
