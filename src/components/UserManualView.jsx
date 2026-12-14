import { useState } from 'react';

const MANUAL_CONTENT = {
  en: {
    heading: 'SkillSwap Newcomer User Manual',
    subtitle:
      'Step-by-step guide to learning, teaching, and managing time credits.',
    sections: [
      {
        title: '1. Getting Started & Switching Members',
        points: [
          'Every member starts with 10 time credits.',
          'Use the "Active Member" dropdown in the top bar to switch between 4 demo students (Aarav, Priya, Rohan, Meera). All tabs update immediately.',
          'Use the "Theme" dropdown to pick your preferred look (Warm Atelier, Midnight Studio, Nordic Mint, or Classic Slate).',
          'Click "Reset Demo" anytime to restore fresh sample data relative to the current time.',
        ],
      },
      {
        title: '2. Marketplace — Finding & Booking a Skill',
        points: [
          'Search by skill title or mentor name, and filter by Category, Level, Duration (30 or 60 min), or "Hide Fully Booked".',
          'Sort offers by Highest Rated, Lowest Cost, or Highest Cost.',
          'Pick an open time slot (within the next 7 days) and click "Book". Credits are deducted immediately and you receive a unique Booking ID (e.g., BK-1009).',
          'You cannot book your own offer, past/taken slots, overlapping times, or more than 3 active Booked sessions at once.',
        ],
      },
      {
        title: '3. Wallet — Tracking Your Time Credits',
        points: [
          'Your balance is always calculated live as: 10 starting credits + sum of all ledger entries.',
          'Every booking, cancellation refund, and mentor earning appears in the Credit Ledger with its date, type, and Booking ID.',
        ],
      },
      {
        title: '4. My Sessions — Cancellations & Ratings',
        points: [
          'View all sessions you booked along with their status: Booked, Completed, or Cancelled.',
          'Cancel 2 hours or more before start time → 100% full credit refund.',
          'Cancel less than 2 hours before start time → 50% floored refund (e.g., 3 credits → 1 credit refunded). Cancelling frees the slot.',
          'Once a session is Completed, you can rate it 1–5 stars (one time only), which updates the offer’s average rating.',
        ],
      },
      {
        title: '5. Mentor Desk — Teaching & Earning Credits',
        points: [
          'Create a new skill offer by entering a title, category, level, duration (30 or 60 min), cost (1–5 credits), and at least one future time slot within 7 days.',
          'View all bookings on your offers sorted by start time.',
          'After a Booked session’s start time passes, click "Mark Completed" to receive the credits in your Wallet.',
        ],
      },
      {
        title: '6. AI Assistant',
        points: [
          'Click "Ask SkillSwap AI" in the bottom-right corner anytime to check your balance, get session recommendations, calculate math, or ask general study questions.',
        ],
      },
    ],
  },
  hi: {
    heading: 'SkillSwap नए उपयोगकर्ताओं के लिए गाइड (User Manual)',
    subtitle:
      'सीखने, सिखाने और टाइम-क्रेडिट (Time Credits) मैनेज करने की आसान स्टेप-बाय-स्टेप गाइड।',
    sections: [
      {
        title: '1. शुरुआत कैसे करें और डेमो मेंबर कैसे बदलें',
        points: [
          'हर सदस्य की शुरुआत 10 टाइम क्रेडिट (credits) से होती है।',
          'ऊपर दिए गए "Active Member" ड्रॉपडाउन से आप 4 डेमो छात्रों (Aarav, Priya, Rohan, Meera) के बीच स्विच कर सकते हैं। सभी टैब तुरंत अपडेट हो जाते हैं।',
          '"Theme" ड्रॉपडाउन से आप अपनी पसंद की थीम (Warm Atelier, Midnight Studio, Nordic Mint, Classic Slate) चुन सकते हैं।',
          'किसी भी समय "Reset Demo" दबाकर नया सैंपल डेटा वापस ला सकते हैं।',
        ],
      },
      {
        title: '2. Marketplace — स्किल खोजें और सेशन बुक करें',
        points: [
          'स्किल के नाम या मेंटर के नाम से सर्च करें, और Category, Level, Duration (30 या 60 मिनट) या "Hide Fully Booked" से फ़िल्टर करें।',
          'ऑफर्स को Highest Rated, Lowest Cost, या Highest Cost के अनुसार सॉर्ट करें।',
          'अगले 7 दिनों के भीतर कोई खाली स्लॉट चुनें और "Book" पर क्लिक करें। क्रेडिट तुरंत कट जाते हैं और आपको एक यूनिक Booking ID (जैसे BK-1009) मिलती है।',
          'आप अपना खुद का ऑफर, बीता हुआ या पहले से बुक स्लॉट, ओवरलैप होने वाला समय, या एक साथ 3 से ज़्यादा Booked सेशन बुक नहीं कर सकते।',
        ],
      },
      {
        title: '3. Wallet — अपने टाइम क्रेडिट का हिसाब देखें',
        points: [
          'आपका बैलेंस हमेशा इस तरह गिना जाता है: 10 शुरुआती क्रेडिट + लेजर एंट्रीज़ का कुल जोड़।',
          'हर बुकिंग, रिफंड और मेंटर कमाई (earning) की तारीख, प्रकार और Booking ID आपके Credit Ledger में दिखती है।',
        ],
      },
      {
        title: '4. My Sessions — सेशन कैंसिल करना और रेटिंग देना',
        points: [
          'यहाँ आपके बुक किए गए सभी सेशन और उनका स्टेटस (Booked, Completed, Cancelled) दिखता है।',
          'शुरू होने से 2 घंटे या उससे पहले कैंसिल करने पर → 100% पूरा रिफंड मिलता है।',
          '2 घंटे से कम समय पहले कैंसिल करने पर → 50% (floored) रिफंड मिलता है (जैसे 3 क्रेडिट → 1 क्रेडिट)। कैंसिल करने से स्लॉट फिर से खाली हो जाता है।',
          'सेशन Completed होने के बाद आप उसे केवल एक बार 1 से 5 स्टार तक रेटिंग दे सकते हैं, जिससे ऑफर की औसत रेटिंग अपडेट होती है।',
        ],
      },
      {
        title: '5. Mentor Desk — सिखाएं और क्रेडिट कमाएं',
        points: [
          'नया ऑफर बनाने के लिए टाइटल, कैटेगरी, लेवल, ड्यूरेशन (30 या 60 मिनट), कॉस्ट (1–5 क्रेडिट) और अगले 7 दिनों के अंदर कम से कम एक भविष्य का स्लॉट जोड़ें।',
          'अपने ऑफर्स पर आई सभी बुकिंग्स को स्टार्ट टाइम के क्रम में देखें।',
          'सेशन का स्टार्ट टाइम बीत जाने के बाद "Mark Completed" पर क्लिक करें — तभी मेंटर को क्रेडिट मिलते हैं।',
        ],
      },
      {
        title: '6. AI असिस्टेंट (Chatbot)',
        points: [
          'नीचे दाईं ओर "Ask SkillSwap AI" बटन पर क्लिक करके आप अपना बैलेंस पूछ सकते हैं, कोर्स सुझाव ले सकते हैं, गणित हल कर सकते हैं या सामान्य पढ़ाई के सवाल पूछ सकते हैं।',
        ],
      },
    ],
  },
};

export default function UserManualView() {
  const [lang, setLang] = useState('both'); // 'en' | 'hi' | 'both'

  const renderBlock = (content, badgeLabel) => (
    <div className="manual-column">
      <div className="manual-lang-header">
        <span className="badge badge-category">{badgeLabel}</span>
        <h3>{content.heading}</h3>
        <p className="muted">{content.subtitle}</p>
      </div>
      <div className="manual-cards">
        {content.sections.map((sec) => (
          <article key={sec.title} className="card manual-card">
            <h4>{sec.title}</h4>
            <ul className="manual-list">
              {sec.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <section aria-labelledby="manual-heading">
      <div className="section-header">
        <div>
          <h2 id="manual-heading">
            Newcomer <span className="serif-italic">User Manual</span> (English &amp; हिंदी)
          </h2>
          <p className="muted">
            Switch between English, Hindi, or side-by-side bilingual view.
          </p>
        </div>

        <div className="view-toggle" role="group" aria-label="Manual language">
          <button
            type="button"
            className={lang === 'both' ? 'active' : ''}
            onClick={() => setLang('both')}
          >
            Both
          </button>
          <button
            type="button"
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
          >
            English
          </button>
          <button
            type="button"
            className={lang === 'hi' ? 'active' : ''}
            onClick={() => setLang('hi')}
          >
            हिंदी
          </button>
        </div>
      </div>

      <div className={`manual-grid ${lang === 'both' ? 'two-col' : 'one-col'}`}>
        {(lang === 'en' || lang === 'both') && renderBlock(MANUAL_CONTENT.en, 'English')}
        {(lang === 'hi' || lang === 'both') && renderBlock(MANUAL_CONTENT.hi, 'हिंदी (Hindi)')}
      </div>
    </section>
  );
}
