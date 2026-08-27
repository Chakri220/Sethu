import React, { useState, useEffect, useRef } from "react";
import {
  UtensilsCrossed, Shirt, Gift, Receipt, Heart, ArrowRight,
  MapPin, Check,
} from "lucide-react";

/*
  SETHU — landing page (public launch version)
  Dark indigo hero · big gold wordmark · animated distance line · email signup.
  No login, no app — just the story and a way to raise your hand.

  SIGNUPS: right now they show on-screen (and log to the browser console).
  To have them arrive in your inbox automatically, see the note at the very
  bottom of this file — it's a 2-minute Formspree hookup.
*/

const C = {
  night: "#141B34",
  nightDeep: "#0C1122",
  lamp: "#E8A33D",
  rose: "#E6A08C",
  cream: "#F7F1E7",
  creamDeep: "#EFE6D6",
  ink: "#22283C",
  slate: "#5C6478",
  mist: "#9AA0B0",
  leaf: "#5B8C6E",
};

// ---- OPTIONAL: paste your Formspree form ID here to receive signups by email.
// Get one free at formspree.io (create a form -> copy the ID like "xyzabcde").
// Leave blank and signups still work on-screen; they just won't email you.
const FORMSPREE_ID = "xrpgzqrk";

const SERVICES = [
  { icon: UtensilsCrossed, label: "Food", copy: "Their favorite meal, ordered from here and delivered to their door tonight." },
  { icon: Shirt, label: "Clothing", copy: "An outfit for the wedding, the festival, the day you can't be there in person." },
  { icon: Gift, label: "Gifts", copy: "Mark the birthday, the occasion, the just-because — without asking anyone a favor." },
  { icon: Receipt, label: "Bills", copy: "Quietly cover a parent's electricity or gas from thousands of miles away.", soon: true },
];

function DistanceLine() {
  return (
    <svg viewBox="0 0 400 120" width="100%" style={{ maxWidth: 420, display: "block", margin: "0 auto" }} aria-hidden="true">
      <defs>
        <linearGradient id="thread" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={C.rose} />
          <stop offset="100%" stopColor={C.lamp} />
        </linearGradient>
      </defs>
      <path d="M 60 80 Q 200 10 340 80" fill="none" stroke="url(#thread)" strokeWidth="2" strokeDasharray="4 5" opacity="0.85">
        <animate attributeName="stroke-dashoffset" from="0" to="-90" dur="3s" repeatCount="indefinite" />
      </path>
      <g>
        <circle cx="60" cy="80" r="6" fill={C.rose} />
        <circle cx="60" cy="80" r="6" fill={C.rose} opacity="0.4">
          <animate attributeName="r" from="6" to="15" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="0.4" to="0" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <text x="60" y="104" textAnchor="middle" fill={C.mist} fontSize="11" fontFamily="'Karla',sans-serif">You, in the U.S.</text>
      </g>
      <g>
        <circle cx="340" cy="80" r="6" fill={C.lamp} />
        <circle cx="340" cy="80" r="6" fill={C.lamp} opacity="0.4">
          <animate attributeName="r" from="6" to="15" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="0.4" to="0" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
        </circle>
        <text x="340" y="104" textAnchor="middle" fill={C.mist} fontSize="11" fontFamily="'Karla',sans-serif">Family, in India</text>
      </g>
    </svg>
  );
}

export default function Landing() {
  const [signups, setSignups] = useState([]);
  const [email, setEmail] = useState("");
  const [interests, setInterests] = useState([]);
  const [city, setCity] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    try { const s = window.__SETHU_SIGNUPS__; if (Array.isArray(s)) setSignups(s); } catch (e) {}
  }, []);

  function toggleInterest(label) {
    setInterests((cur) => cur.includes(label) ? cur.filter((x) => x !== label) : [...cur, label]);
  }
  const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  async function submit() {
    if (!validEmail(email)) return setError("Enter a valid email so we can reach you.");
    if (interests.length === 0) return setError("Pick at least one thing you'd use Sethu for.");
    setError("");
    const entry = { email: email.trim(), interests: interests.join(", "), city: city.trim() || "—", at: new Date().toISOString() };

    // If a Formspree ID is set, send it there so it reaches your inbox.
    if (FORMSPREE_ID) {
      setBusy(true);
      try {
        await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(entry),
        });
      } catch (e) { /* still record locally below */ }
      setBusy(false);
    }

    const next = [entry, ...signups];
    setSignups(next);
    try { window.__SETHU_SIGNUPS__ = next; } catch (e) {}
    console.log("New Sethu signup:", entry); // visible to you in the browser console
    setSubmitted(true);
    setEmail(""); setInterests([]); setCity("");
  }

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div style={{ fontFamily: "'Karla', system-ui, sans-serif", background: C.cream, color: C.ink, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Karla:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        .sethu-in:focus { outline: none; border-color: ${C.night} !important; }
        .sethu-in::placeholder { color: ${C.mist}; }
        .svc:hover { transform: translateY(-3px); }
        .lift { transition: transform .18s ease; }
        .lift:hover { transform: translateY(-2px); }
        button:focus-visible { outline: 3px solid ${C.lamp}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce){ *{animation:none!important;transition:none!important} }
      `}</style>

      {/* HERO */}
      <section style={{ background: C.night, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.5, backgroundImage: `radial-gradient(1.5px 1.5px at 20% 30%, ${C.mist} 50%, transparent), radial-gradient(1px 1px at 70% 20%, ${C.mist} 50%, transparent), radial-gradient(1px 1px at 40% 60%, ${C.mist} 50%, transparent), radial-gradient(1.5px 1.5px at 85% 50%, ${C.mist} 50%, transparent)`, backgroundRepeat: "no-repeat" }} />

        <nav style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", maxWidth: 1120, margin: "0 auto" }}>
          <span style={{ fontFamily: "'Fraunces', serif", fontSize: 24, fontWeight: 600, color: C.cream }}>Sethu</span>
          <button onClick={scrollToForm} className="lift" style={{ background: C.lamp, border: "none", color: C.nightDeep, padding: "10px 18px", borderRadius: 1000, fontSize: 14.5, fontWeight: 700, cursor: "pointer", fontFamily: "'Karla',sans-serif" }}>
            Get early access
          </button>
        </nav>

        <div style={{ position: "relative", maxWidth: 900, margin: "0 auto", padding: "44px 24px 6px", textAlign: "center" }}>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(66px, 15vw, 156px)", fontWeight: 600, letterSpacing: "0.02em", lineHeight: 1, margin: "0 0 6px", color: C.lamp }}>Sethu</h1>
          <p style={{ fontFamily: "'Karla', sans-serif", fontSize: "clamp(12px, 2vw, 15px)", fontWeight: 600, letterSpacing: "0.32em", color: C.rose, margin: 0, textTransform: "uppercase" }}>a bridge home</p>
        </div>

        <div style={{ position: "relative", maxWidth: 780, margin: "0 auto", padding: "26px 24px 18px", textAlign: "center" }}>
          <p style={{ color: C.lamp, fontSize: 13, fontWeight: 700, letterSpacing: "0.18em", marginBottom: 18 }}>FOR THE MILES BETWEEN YOU AND HOME</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", color: C.cream, fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 600, lineHeight: 1.14, letterSpacing: "-0.01em", margin: "0 0 22px" }}>
            You're 8,000 miles away.<br /><span style={{ color: C.rose }}>Be there anyway.</span>
          </h2>
          <p style={{ color: "#C4CADA", fontSize: "clamp(16px, 2.2vw, 18.5px)", lineHeight: 1.6, maxWidth: 540, margin: "0 auto 30px" }}>
            Send your parents dinner tonight. An outfit for the wedding you'll miss. A gift for the festival you can't fly home for — ordered from here, delivered to their door in India.
          </p>
          <button onClick={scrollToForm} className="lift" style={{ display: "inline-flex", alignItems: "center", gap: 9, background: C.lamp, color: C.nightDeep, border: "none", borderRadius: 1000, padding: "15px 30px", fontSize: 16.5, fontWeight: 700, cursor: "pointer", fontFamily: "'Karla',sans-serif" }}>
            Get early access <ArrowRight size={18} />
          </button>
        </div>

        <div style={{ position: "relative", padding: "8px 24px 54px" }}><DistanceLine /></div>
      </section>

      {/* QUOTE */}
      <section style={{ background: C.nightDeep }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "44px 24px", textAlign: "center" }}>
          <p style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(19px, 3vw, 25px)", fontStyle: "italic", color: C.cream, lineHeight: 1.5, fontWeight: 400, margin: 0 }}>
            "I text my cousin to order food for my mom. I ask my brother to pick up her medicines. I feel like a guest in my own family's life."
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "70px 24px 20px" }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <p style={{ color: C.lamp, fontSize: 12, fontWeight: 700, letterSpacing: "0.16em", marginBottom: 12 }}>ONE PLACE, NOT FIVE</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 600, color: C.ink, margin: 0 }}>Everything you'd ask a relative to do</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 }}>
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="svc" style={{ background: "#fff", border: `1px solid ${C.creamDeep}`, borderRadius: 16, padding: "26px 22px", transition: "transform 0.2s ease", position: "relative" }}>
                {s.soon && <span style={{ position: "absolute", top: 16, right: 16, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", color: C.slate, background: C.creamDeep, padding: "3px 8px", borderRadius: 999 }}>SOON</span>}
                <div style={{ width: 46, height: 46, borderRadius: 12, background: C.night, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <Icon size={22} color={C.lamp} />
                </div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 21, fontWeight: 600, margin: "0 0 7px", color: C.ink }}>{s.label}</h3>
                <p style={{ fontSize: 14.5, color: C.slate, lineHeight: 1.5, margin: 0 }}>{s.copy}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW */}
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "56px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 28 }}>
          {[
            { n: "1", t: "Tell us what to send", d: "Paste a link or describe it — a dish, an outfit, a gift. Set your budget." },
            { n: "2", t: "We place the order in India", d: "Our team orders it on the ground, from the platforms your family trusts." },
            { n: "3", t: "It arrives at their door", d: "Delivered to your family, tracked start to finish. You get the confirmation." },
          ].map((step) => (
            <div key={step.n}>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: 40, fontWeight: 600, color: C.rose, lineHeight: 1, marginBottom: 12 }}>{step.n}</div>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 19, fontWeight: 600, margin: "0 0 8px", color: C.ink }}>{step.t}</h3>
              <p style={{ fontSize: 14.5, color: C.slate, lineHeight: 1.55, margin: 0 }}>{step.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNUP */}
      <section ref={formRef} style={{ background: C.night, padding: "68px 24px" }}>
        <div style={{ maxWidth: 540, margin: "0 auto" }}>
          {!submitted ? (
            <>
              <div style={{ textAlign: "center", marginBottom: 30 }}>
                <Heart size={30} color={C.rose} style={{ marginBottom: 16 }} />
                <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(26px, 4vw, 34px)", fontWeight: 600, color: C.cream, margin: "0 0 12px", lineHeight: 1.2 }}>
                  Be the first to close the distance
                </h2>
                <p style={{ color: "#C4CADA", fontSize: 16, lineHeight: 1.55, margin: 0 }}>
                  We're opening to a small first group. Tell us what you'd use it for, and we'll reach out when it's your turn.
                </p>
              </div>

              <div style={{ background: "#fff", borderRadius: 18, padding: "26px 24px" }}>
                <label style={{ fontSize: 13, fontWeight: 700, color: C.ink, display: "block", marginBottom: 8 }}>What would you use Sethu for?</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
                  {SERVICES.map((s) => {
                    const on = interests.includes(s.label);
                    return (
                      <button key={s.label} onClick={() => toggleInterest(s.label)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 13px", borderRadius: 999, border: `1.5px solid ${on ? C.night : C.creamDeep}`, background: on ? C.night : "#fff", color: on ? "#fff" : C.slate, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'Karla',sans-serif", transition: "all 0.15s" }}>
                        {on && <Check size={14} />}{s.label}
                      </button>
                    );
                  })}
                </div>

                <label style={{ fontSize: 13, fontWeight: 700, color: C.ink, display: "block", marginBottom: 8 }}>Your email</label>
                <input className="sethu-in" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com"
                  style={{ width: "100%", border: `1.5px solid ${C.creamDeep}`, borderRadius: 11, padding: "12px 14px", fontSize: 15.5, fontFamily: "'Karla',sans-serif", color: C.ink, marginBottom: 16 }} />

                <label style={{ fontSize: 13, fontWeight: 700, color: C.ink, display: "block", marginBottom: 8 }}>Which U.S. city are you in? <span style={{ color: C.mist, fontWeight: 500 }}>(optional)</span></label>
                <div style={{ position: "relative", marginBottom: 20 }}>
                  <MapPin size={16} color={C.mist} style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)" }} />
                  <input className="sethu-in" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Jersey City, NJ"
                    style={{ width: "100%", border: `1.5px solid ${C.creamDeep}`, borderRadius: 11, padding: "12px 14px 12px 38px", fontSize: 15.5, fontFamily: "'Karla',sans-serif", color: C.ink }} />
                </div>

                {error && <p style={{ color: "#B23A48", fontSize: 13.5, fontWeight: 600, margin: "0 0 14px" }}>{error}</p>}

                <button onClick={submit} disabled={busy} className="lift" style={{ width: "100%", background: C.lamp, color: C.nightDeep, border: "none", borderRadius: 12, padding: "15px", fontSize: 16, fontWeight: 700, cursor: busy ? "wait" : "pointer", fontFamily: "'Karla',sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, opacity: busy ? 0.7 : 1 }}>
                  {busy ? "One moment…" : <>Claim my early spot <ArrowRight size={18} /></>}
                </button>
                <p style={{ fontSize: 12.5, color: C.mist, textAlign: "center", margin: "14px 0 0" }}>No charge now. We'll only email you about early access.</p>
              </div>
            </>
          ) : (
            <div style={{ background: "#fff", borderRadius: 18, padding: "40px 28px", textAlign: "center" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: `${C.leaf}1A`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
                <Check size={28} color={C.leaf} />
              </div>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 600, color: C.ink, margin: "0 0 10px" }}>You're on the list.</h2>
              <p style={{ color: C.slate, fontSize: 15.5, lineHeight: 1.55, margin: "0 0 22px" }}>
                We'll reach out when your spot opens. Thank you for helping us build something your family will feel.
              </p>
              <button onClick={() => setSubmitted(false)} className="lift" style={{ background: "none", border: `1.5px solid ${C.creamDeep}`, color: C.ink, borderRadius: 11, padding: "11px 20px", fontSize: 14.5, fontWeight: 600, cursor: "pointer", fontFamily: "'Karla',sans-serif" }}>
                Sign up another email
              </button>
            </div>
          )}
        </div>
      </section>

      <footer style={{ background: C.nightDeep, padding: "34px 24px", textAlign: "center" }}>
        <div style={{ fontFamily: "'Fraunces', serif", fontSize: 30, fontWeight: 600, color: C.cream, marginBottom: 8 }}>Sethu</div>
        <p style={{ color: C.mist, fontSize: 13, margin: 0 }}>A bridge home — one delivery at a time.</p>
      </footer>
    </div>
  );
}

/*
  ============================================================
  HOW TO GET SIGNUPS IN YOUR INBOX (optional, ~2 minutes)
  ============================================================
  Right now, signups appear on the page and log to the browser
  console. To receive each one by email automatically:

    1. Go to formspree.io and create a free account.
    2. Create a new form; copy its ID (looks like "xyzabcde").
    3. Paste it into FORMSPREE_ID near the top of this file.
    4. Re-deploy (on Vercel, just push the change — it rebuilds).

  Every signup will then be emailed to you, no server needed.
  ============================================================
*/
