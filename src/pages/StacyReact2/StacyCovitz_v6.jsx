/**
 * DEMO PAGE v5 — Built by Arsh Agarwal · Tech Concierge
 * Client: Stacy Covitz — Meta Ad Strategist
 * Design inspiration: Two Fish Creative (two.fish) — dark base, ghost/stacked text,
 * scroll-triggered animations, numbered sequences, bold display typography
 */

import { useState, useEffect, useRef } from "react";

// ─── Brand + Design Tokens ────────────────────────────────────
const NAVY    = "#0B1220";
const NAVY2   = "#131D30";
const PINK    = "#F72585";
const PINK_LT = "#FF6EB4";
const PINK_DIM = "rgba(247,37,133,0.12)";
const WHITE   = "#FFFFFF";
const GHOST   = "rgba(255,255,255,0.04)";
const MID     = "#8892A4";
const TEXT    = "#E8EDF5";

// ─── Scroll animation hook ────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── Animated reveal wrapper ──────────────────────────────────
function Reveal({ children, delay = 0, direction = "up" }) {
  const [ref, visible] = useInView();
  const transforms = { up: "translateY(40px)", left: "translateX(-40px)", right: "translateX(40px)", none: "none" };
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : transforms[direction],
      transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

// ─── Ghost headline component ─────────────────────────────────
function GhostHeadline({ text, style = {} }) {
  return (
    <div style={{ position: "relative", display: "inline-block", ...style }}>
      {/* Ghost layer */}
      <span aria-hidden="true" style={{
        position: "absolute", top: 4, left: 4,
        fontFamily: "'Clash Display', 'Bebas Neue', sans-serif",
        fontWeight: 700, color: "transparent",
        WebkitTextStroke: "1px rgba(247,37,133,0.15)",
        whiteSpace: "nowrap", userSelect: "none",
        fontSize: "inherit", lineHeight: "inherit"
      }}>{text}</span>
      {/* Real layer */}
      <span style={{ position: "relative", zIndex: 1 }}>{text}</span>
    </div>
  );
}

// ─── Section label ─────────────────────────────────────────────
function SectionLabel({ num, text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
      {num && <span style={{
        fontFamily: "monospace", fontSize: 11, color: PINK,
        letterSpacing: "0.2em", opacity: 0.7
      }}>{num}</span>}
      {num && <div style={{ width: 32, height: 1, backgroundColor: PINK, opacity: 0.4 }} />}
      <span style={{
        fontFamily: "'DM Mono', monospace", fontSize: 11,
        fontWeight: 500, letterSpacing: "0.18em",
        textTransform: "uppercase", color: PINK
      }}>{text}</span>
    </div>
  );
}

// ─── Divider ───────────────────────────────────────────────────
function Divider() {
  return <div style={{ height: 1, backgroundColor: "rgba(255,255,255,0.06)", margin: "0 24px" }} />;
}

// ─── Data ──────────────────────────────────────────────────────
const painPoints = [
  { n: "01", headline: "You're spending money on ads. Just not making any.", body: "Impressions? Sure. Clicks? Maybe. Clients in the door? Crickets. Something's off — and that's exactly the kind of thing I find in 20 minutes." },
  { n: "02", headline: "Your email list is looking pretty dusty.", body: "You know ads could fix this. But every time you try, you're three hours deep in Ads Manager and more confused than when you started." },
  { n: "03", headline: "Your agency isn't communicating and you feel like just a number.", body: "You're paying for managed ads but nobody's actually in your corner. No updates, no strategy calls, no real answers. Just a monthly invoice." },
  { n: "04", headline: "You're trying to keep up with Meta. And it's exhausting.", body: "Meta changes constantly. New features, new rules, new bugs. I stay on top of all of it so you don't have to. That's the deal." },
  { n: "05", headline: "You didn't start your business to become an ads manager.", body: "You can get back to what you do best and stop trying to keep up with an ever-changing platform. It's enough trying to run your business." },
  { n: "06", headline: "Install your Pixel. Yesterday.", body: "Yep. It's a thing. Ask any of my clients. 😂 If it's not installed and firing correctly, you're running ads completely blind." },
];

const offers = [
  {
    n: "01", tag: "Done For You",
    title: "White Glove Meta Ads Management",
    price: "From $2,000/mo",
    note: "3-month minimum · Ad spend not included",
    body: "Full-funnel ad management for established brands that want hands-off scaling. Stacy personally handles your creative, testing plan, and weekly performance reporting — using her No-Fluff Framework™. Nothing slips through the cracks.",
    items: ["Full-funnel ad management", "Creative + testing plan", "Weekly performance reporting", "You're never just a number", "Predictable leads and sales"],
    cta: "See Details →", link: "https://stacycovitz.com/home/hire"
  },
  {
    n: "02", tag: "Done With You",
    title: "Build — 6-Week Program",
    price: "From $2,500",
    note: "One-time build · No retainer",
    body: "For founders who want an ads system built with support. Launch-ready campaigns plus a clear plan to scale — all built inside Ads Manager together over 6 weeks.",
    items: ["Campaign strategy + plan", "Build support inside Ads Manager", "Weekly support calls (6 weeks)", "Launch-ready at the end", "Clear roadmap to scale"],
    cta: "See Details →", link: "https://stacycovitz.com/home/hire"
  },
  {
    n: "03", tag: "Start Here · $297",
    title: "Ad Readiness Review",
    price: "$297",
    note: "No call · Delivered in 3 business days",
    body: "Not ready for full management? Get a Loom + action plan showing exactly what to fix and what to test next. Tracking, funnel, offer — all checked. Know if you should DIY, build with support, or hire out.",
    items: ["Tracking + funnel/offer check", "Priority fixes + roadmap", "Loom walkthrough delivered", "No call required", "Next-step recommendation"],
    cta: "Reserve Your Spot →", link: "https://stacycovitz.com/order"
  },
  {
    n: "04", tag: "Course",
    title: "ADvisory",
    price: "Self-paced",
    note: "With Jody Milward · Social Charlie",
    body: "The premium 6-module Facebook Ads training built for coaches, consultants, and course creators. Checklists, calculators, and strategies Ad Managers actually use — co-created with Jody Milward, who's managed $4M+ in ad spend.",
    items: ["6 modules + video lessons + worksheets", "Ad spend/revenue calculators", "Avatars, copy, and funnel strategy", "Campaign objectives deep-dive", "Metrics that actually move the needle"],
    cta: "Get ADvisory →", link: "https://learn.stacycovitz.com/advisory"
  }
];

const testimonials = [
  { summary: "Finally reached a follower goal she'd had for years.", quote: "She helped me reach a follower goal I've had for years...", name: "Rachelle L.", title: "Food and Travel Blogger", initial: "R" },
  { summary: "Made it super simple — no overwhelm, just results.", quote: "She made it super simple...", name: "Lynn N.", title: "Content Creator", initial: "L" },
  { summary: "The expert who tells you the real picture.", quote: "I am so thankful for an expert — NOT paid by Meta — who can give me the real picture of how my social media brand-building and marketing efforts can best be optimized...", name: "Verified Client", title: "Online Business Owner", initial: "V" },
  { summary: "Comprehensive, clear, and miles better than anything else out there.", quote: "ADvisory is an incredible Facebook Ad training! I have been seriously blown away by how comprehensive the content is compared to other courses I have enrolled in. I wish I had this style and quality of content when I was starting out — it would have answered a lot of my questions much more quickly and clearly.", name: "Talia Browne", title: "ADvisory Student", initial: "T" },
  /* MOCK — replace before launch */
  { summary: "Found the problem in 20 minutes I'd been missing for months.", quote: "I'd been burning money on ads that weren't converting. Stacy audited my account and immediately spotted what was wrong. I wish I'd called her sooner.", name: "Client Name", title: "Course Creator", initial: "C" },
];

const faqs = [
  { q: "Do you guarantee results?", a: "It wouldn't be right to guarantee results — there are too many factors outside anyone's control. What Stacy guarantees is her best work, full attention, and a strategy built specifically for your business. Be skeptical of anyone who promises guaranteed results." },
  { q: "How much do I need to spend on ads?", a: "After your strategy call, Stacy will give a specific recommendation. As a general rule: if you're not in a position to spend at least $500/month on ad spend, we'll talk about other ways to help you first." },
  { q: "How soon will I see results?", a: "You'll start getting data the moment your ads go live. But give yourself 90 days — that's the realistic window to launch, test, optimize, and dial in all the pieces." },
  { q: "Who will actually be working on my ads?", a: "Stacy. Only Stacy. No outsourcing, no junior account managers. That's what White Glove means." },
  { q: "What if I have no idea what kind of ads will work for me?", a: "That's exactly why you book a call. Stacy will look at your offers, assets, budget, and goals — then build a strategy she recommends." },
  { q: "What's the deal with the Pixel?", a: "Install it. Yesterday. 😂 If your Meta Pixel isn't installed and firing correctly, you're running ads completely blind — and it's the first thing Stacy checks." },
];

// ─── Components ────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "18px 32px",
      backgroundColor: scrolled ? "rgba(11,18,32,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      transition: "all 0.4s ease",
      display: "flex", alignItems: "center", justifyContent: "space-between"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <img
          src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/gLIshVcZOgHjCIdfGkBr/media/65f49c2e4fc78ca03cb0bec8.png"
          alt="Stacy Covitz" style={{ height: 32, width: "auto", objectFit: "contain", filter: "brightness(0) invert(1)" }}
          onError={e => e.target.style.display = "none"}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        {["facebook.com/stacyandco","instagram.com/stacyacovitz"].map((href, i) => (
          <a key={i} href={`https://${href}`} target="_blank" rel="noopener noreferrer"
            style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontFamily: "DM Mono, monospace",
              textDecoration: "none", letterSpacing: "0.1em", transition: "color 0.2s" }}>
            {i === 0 ? "FB" : "IG"}
          </a>
        ))}
        <a href="https://stacycovitz.com/stacy-sp-dc" target="_blank" rel="noopener noreferrer"
          style={{
            backgroundColor: PINK, color: WHITE, fontFamily: "'DM Mono', monospace",
            fontWeight: 500, fontSize: 11, padding: "10px 22px", borderRadius: 2,
            textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase",
            transition: "opacity 0.2s", boxShadow: `0 0 24px ${PINK}40`
          }}>
          Book a Call
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{
      minHeight: "100vh", backgroundColor: NAVY,
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "120px 48px 80px", position: "relative", overflow: "hidden"
    }}>
      {/* Noise grain overlay */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.025,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        backgroundSize: "128px 128px", pointerEvents: "none"
      }} />
      {/* Pink glow */}
      <div style={{
        position: "absolute", top: "30%", right: "-10%",
        width: 600, height: 600, borderRadius: "50%",
        backgroundColor: PINK, opacity: 0.04,
        filter: "blur(120px)", pointerEvents: "none"
      }} />

      <div style={{ maxWidth: 900, position: "relative" }}>
        <Reveal delay={0}>
          <SectionLabel text="Meta Ad Strategist · White Glove Management" />
        </Reveal>

        <Reveal delay={0.1}>
          <h1 style={{
            fontFamily: "'Bebas Neue', 'Impact', sans-serif",
            fontSize: "clamp(4rem, 10vw, 9rem)",
            lineHeight: 0.92, color: WHITE,
            marginBottom: 8, letterSpacing: "-0.01em"
          }}>
            <GhostHeadline text="Does it feel" />
            <br />
            <span style={{ color: PINK }}>like you're</span>
            <br />
            <GhostHeadline text="shouting into" />
            <br />
            <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)", color: "transparent" }}>the void?</span>
          </h1>
        </Reveal>

        <Reveal delay={0.3}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: 18, lineHeight: 1.7,
            color: MID, maxWidth: 520, margin: "32px 0 40px"
          }}>
            I'll get straight to the point — if your Meta ads aren't working, something is off. You deserve someone who'll actually get in your account, find it, and fix it.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
            <a href="https://stacycovitz.com/stacy-sp-dc" target="_blank" rel="noopener noreferrer"
              style={{
                backgroundColor: PINK, color: WHITE,
                fontFamily: "'DM Mono', monospace", fontWeight: 500,
                fontSize: 12, padding: "16px 32px", borderRadius: 2,
                textDecoration: "none", letterSpacing: "0.12em",
                textTransform: "uppercase", boxShadow: `0 0 40px ${PINK}50`,
                transition: "all 0.3s ease"
              }}>
              I Want To Partner With You →
            </a>
            <a href="#services"
              style={{
                color: "rgba(255,255,255,0.4)", fontFamily: "'DM Mono', monospace",
                fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase",
                textDecoration: "none", transition: "color 0.2s"
              }}>
              See Services ↓
            </a>
          </div>
        </Reveal>

        {/* Stat bar */}
        <Reveal delay={0.5}>
          <div style={{
            display: "flex", gap: 40, flexWrap: "wrap",
            marginTop: 72, paddingTop: 40,
            borderTop: "1px solid rgba(255,255,255,0.08)"
          }}>
            {[
              { val: "1", label: "Person working on your account" },
              { val: "90", label: "Days to see real results" },
              { val: "$0", label: "Paid by Meta" },
            ].map((s, i) => (
              <div key={i}>
                <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 40, color: PINK, lineHeight: 1, margin: 0 }}>{s.val}</p>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: MID, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function VideoSection() {
  return (
    <section style={{ backgroundColor: NAVY2, padding: "100px 48px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel num="— 01" text="Social Proof" />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.4rem, 5vw, 4rem)",
            color: WHITE, marginBottom: 8, letterSpacing: "0.02em"
          }}>
            But don't just take my word for it.
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: MID, marginBottom: 40 }}>
            Watch what <em>Dr. Tarryn MacCarthy</em> has to say...
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{
            borderRadius: 4, overflow: "hidden",
            boxShadow: `0 0 0 1px rgba(255,255,255,0.08), 0 40px 80px rgba(0,0,0,0.5)`,
            position: "relative", paddingBottom: "56.25%", height: 0
          }}>
            <video controls poster="https://socialgenx.com/wp-content/uploads/2023/11/stacy-during-masterclass.png"
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}>
              <source src="https://storage.googleapis.com/msgsndr/gLIshVcZOgHjCIdfGkBr/media/6847624447cd63d45fb6145f.mp4" type="video/mp4" />
            </video>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 24 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: PINK,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: WHITE, fontWeight: 700, fontFamily: "'DM Mono', monospace", fontSize: 14 }}>T</div>
            <div>
              <p style={{ color: WHITE, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, margin: 0 }}>Dr. Tarryn MacCarthy</p>
              <p style={{ color: MID, fontFamily: "'DM Mono', monospace", fontSize: 11, margin: 0, letterSpacing: "0.08em" }}>Verified Client</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PainSection() {
  return (
    <section style={{ backgroundColor: NAVY, padding: "100px 48px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel num="— 02" text="You're in the right place if..." />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.4rem, 5vw, 4rem)",
            color: WHITE, marginBottom: 64, maxWidth: 640, lineHeight: 1.05
          }}>
            <GhostHeadline text="It's crowded" /> out there<br />
            <span style={{ color: PINK }}>in digital land.</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 1, border: "1px solid rgba(255,255,255,0.06)", borderRadius: 4, overflow: "hidden" }}>
          {painPoints.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div style={{
                padding: "36px 32px", backgroundColor: NAVY2,
                borderRight: "1px solid rgba(255,255,255,0.06)",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                transition: "background-color 0.3s",
                cursor: "default"
              }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = NAVY}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = NAVY2}
              >
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: PINK, letterSpacing: "0.2em", marginBottom: 16 }}>{p.n}</p>
                <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 16, color: WHITE, marginBottom: 10, lineHeight: 1.4 }}>{p.headline}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: MID, lineHeight: 1.7, margin: 0 }}>{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CredSection() {
  return (
    <section style={{ backgroundColor: NAVY2, padding: "100px 48px", position: "relative", overflow: "hidden" }}>
      {/* Big ghost text BG */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "20vw", color: "transparent",
        WebkitTextStroke: "1px rgba(247,37,133,0.06)",
        whiteSpace: "nowrap", pointerEvents: "none",
        userSelect: "none", lineHeight: 1
      }}>STACY</div>

      <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        <Reveal direction="left">
          <div style={{ position: "relative" }}>
            <div style={{
              borderRadius: 4, overflow: "hidden",
              boxShadow: `0 0 0 1px rgba(255,255,255,0.08), 0 40px 80px rgba(0,0,0,0.6)`,
              aspectRatio: "3/4"
            }}>
              <img
                src="https://socialgenx.com/wp-content/uploads/2023/11/stacy-during-masterclass.png"
                alt="Stacy Covitz"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                onError={e => { e.target.parentElement.style.backgroundColor = NAVY; e.target.style.display = "none"; }}
              />
            </div>
            {/* Pink accent line */}
            <div style={{ position: "absolute", bottom: -16, left: -16, right: 32, height: 3, backgroundColor: PINK, opacity: 0.6 }} />
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.15}>
          <div>
            <SectionLabel num="— 03" text="Hi, I'm Stacy" />
            <h2 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              color: WHITE, marginBottom: 24, lineHeight: 1.05
            }}>
              Not a Bro Marketer.<br />
              <span style={{ color: PINK }}>Not paid by Meta.</span><br />
              Just results.
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: MID, lineHeight: 1.8, marginBottom: 16 }}>
              I'm a proud Gen Xer who started her business in her 50s after staying home with kids for 20 years. I'm not some social media guru who's got it all figured out. I'm learning — just like you.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: MID, lineHeight: 1.8, marginBottom: 32 }}>
              What you <em style={{ color: TEXT }}>can</em> count on: I'll act like your nosey Aunt Frieda — getting deep into your business using my <strong style={{ color: WHITE }}>No-Fluff Framework™</strong> — and I'll keep my finger on the pulse of your campaigns every step of the way.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                "🚫  Not a Bro Marketer — the tactics are a nope from me",
                "🛡️  NOT paid by Meta — I'll tell you the real picture",
                "👤  One person working your account. That person is me.",
              ].map((t, i) => (
                <div key={i} style={{
                  padding: "12px 16px", borderLeft: `2px solid ${PINK}`,
                  backgroundColor: PINK_DIM, borderRadius: "0 4px 4px 0"
                }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: TEXT, margin: 0 }}>{t}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function OffersSection() {
  return (
    <section id="services" style={{ backgroundColor: NAVY, padding: "100px 48px" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel num="— 04" text="My Customized Services" />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.4rem, 5vw, 4rem)",
            color: WHITE, marginBottom: 64, lineHeight: 1.05
          }}>
            Every option. One place.<br />
            <span style={{ color: PINK }}>Your call.</span>
          </h2>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {offers.map((offer, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div style={{
                backgroundColor: NAVY2, borderRadius: 4, padding: "32px 28px",
                border: "1px solid rgba(255,255,255,0.07)",
                display: "flex", flexDirection: "column", height: "100%",
                transition: "border-color 0.3s, transform 0.3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${PINK}50`; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "none"; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: PINK, letterSpacing: "0.2em" }}>{offer.n}</span>
                  <span style={{
                    fontFamily: "'DM Mono', monospace", fontSize: 9,
                    color: PINK, border: `1px solid ${PINK}40`,
                    padding: "3px 8px", borderRadius: 2, letterSpacing: "0.1em", textTransform: "uppercase"
                  }}>{offer.tag}</span>
                </div>
                <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 17, color: WHITE, marginBottom: 8, lineHeight: 1.3 }}>{offer.title}</h3>
                <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: PINK, margin: "0 0 2px" }}>{offer.price}</p>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: MID, marginBottom: 16, letterSpacing: "0.06em" }}>{offer.note}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: MID, lineHeight: 1.7, marginBottom: 20, flex: 1 }}>{offer.body}</p>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16, marginBottom: 20 }}>
                  {offer.items.map((item, j) => (
                    <div key={j} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                      <span style={{ color: PINK, fontSize: 12, flexShrink: 0 }}>+</span>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: MID }}>{item}</span>
                    </div>
                  ))}
                </div>
                <a href={offer.link} target="_blank" rel="noopener noreferrer"
                  style={{
                    display: "block", textAlign: "center", backgroundColor: "transparent",
                    border: `1px solid ${PINK}60`, color: PINK,
                    fontFamily: "'DM Mono', monospace", fontWeight: 500,
                    fontSize: 11, padding: "12px 20px", borderRadius: 2,
                    textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase",
                    transition: "all 0.2s"
                  }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = PINK; e.currentTarget.style.color = WHITE; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = PINK; }}
                >
                  {offer.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PodcastAndCommunity() {
  return (
    <section style={{ backgroundColor: NAVY, padding: "100px 48px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel num="— 05" text="Beyond the Ads Manager" />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.4rem, 5vw, 4rem)",
            color: WHITE, marginBottom: 56, lineHeight: 1.05
          }}>
            More ways to learn.<br />
            <span style={{ color: PINK }}>Zero bro energy.</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

          {/* Podcast */}
          <Reveal delay={0.1}>
            <div style={{
              backgroundColor: NAVY2, borderRadius: 4, padding: "36px 32px",
              border: "1px solid rgba(255,255,255,0.07)", height: "100%",
              display: "flex", flexDirection: "column"
            }}>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: PINK, letterSpacing: "0.2em", marginBottom: 16 }}>🎧  PODCAST</p>
              <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 20, color: WHITE, marginBottom: 12, lineHeight: 1.3 }}>
                Facebook Ads Quick Tips
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: MID, lineHeight: 1.7, marginBottom: 24, flex: 1 }}>
                5-minute episodes. Real, actionable advice on ad setup, budgets, trends, and more — without the tech overload or stale marketing talk. Plus the occasional hot take on Zuck. 😂
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
                {["Ad setup walkthroughs", "Budget strategies", "Platform updates decoded", "Online culture commentary"].map((t, i) => (
                  <div key={i} style={{ display: "flex", gap: 8 }}>
                    <span style={{ color: PINK, fontSize: 12 }}>+</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: MID }}>{t}</span>
                  </div>
                ))}
              </div>
              <a href="https://facebookadsquicktips.buzzsprout.com" target="_blank" rel="noopener noreferrer"
                style={{
                  display: "block", textAlign: "center",
                  border: "1px solid rgba(247,37,133,0.4)", color: PINK,
                  fontFamily: "'DM Mono', monospace", fontWeight: 500,
                  fontSize: 11, padding: "12px 20px", borderRadius: 2,
                  textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase",
                  transition: "all 0.2s", marginTop: "auto"
                }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = PINK; e.currentTarget.style.color = WHITE; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = PINK; }}
              >
                Listen Now →
              </a>
            </div>
          </Reveal>

          {/* Community */}
          <Reveal delay={0.15}>
            <div style={{
              backgroundColor: NAVY2, borderRadius: 4, padding: "36px 32px",
              border: `1px solid ${PINK}30`, height: "100%",
              display: "flex", flexDirection: "column",
              background: `linear-gradient(135deg, ${NAVY2} 0%, rgba(247,37,133,0.06) 100%)`
            }}>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: PINK, letterSpacing: "0.2em", marginBottom: 16 }}>🔥  FREE COMMUNITY</p>
              <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 20, color: WHITE, marginBottom: 8, lineHeight: 1.3 }}>
                Gen X Ads Community
              </h3>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: MID, letterSpacing: "0.08em", marginBottom: 12 }}>
                47 MEMBERS · FREE · SKOOL
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: MID, lineHeight: 1.7, marginBottom: 24, flex: 1 }}>
                For smart, action-taking women who want ads and strategy explained clearly — with humor, real talk, and zero 10x bro nonsense. Ads the real way.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
                {[
                  "Free 5-Day Ad Challenge to launch your lead magnet",
                  "Free Resource Vault",
                  "Live Coffee Hour",
                  "Real examples + 'do this next' guidance",
                  "Awesome women supporting each other"
                ].map((t, i) => (
                  <div key={i} style={{ display: "flex", gap: 8 }}>
                    <span style={{ color: PINK, fontSize: 12 }}>✅</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: MID }}>{t}</span>
                  </div>
                ))}
              </div>
              <a href="https://www.skool.com/ads-genx/about" target="_blank" rel="noopener noreferrer"
                style={{
                  display: "block", textAlign: "center",
                  backgroundColor: PINK, color: WHITE,
                  fontFamily: "'DM Mono', monospace", fontWeight: 500,
                  fontSize: 11, padding: "12px 20px", borderRadius: 2,
                  textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase",
                  boxShadow: `0 0 24px ${PINK}30`, marginTop: "auto"
                }}>
                Join Free →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section style={{ backgroundColor: NAVY2, padding: "100px 48px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel num="— 06" text="Kind Words From Happy Clients" />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.4rem, 5vw, 4rem)",
            color: WHITE, marginBottom: 56, lineHeight: 1.05
          }}>
            Don't just take<br />
            <span style={{ color: PINK }}>my word for it.</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div style={{
                padding: "32px 28px", backgroundColor: NAVY,
                borderRadius: 4, border: "1px solid rgba(255,255,255,0.07)",
                display: "flex", flexDirection: "column"
              }}>
                <div style={{ marginBottom: 16 }}>
                  {[...Array(5)].map((_, s) => (
                    <span key={s} style={{ color: PINK, fontSize: 12 }}>★</span>
                  ))}
                </div>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
                  fontSize: 15, color: WHITE, marginBottom: 12, lineHeight: 1.4,
                  fontStyle: "italic"
                }}>"{t.summary}"</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: MID, lineHeight: 1.7, marginBottom: 24, flex: 1 }}>"{t.quote}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%", backgroundColor: PINK,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: WHITE, fontWeight: 700, fontFamily: "'DM Mono', monospace", fontSize: 14, flexShrink: 0
                  }}>{t.initial}</div>
                  <div>
                    <p style={{ color: TEXT, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13, margin: 0 }}>{t.name}</p>
                    <p style={{ color: MID, fontFamily: "'DM Mono', monospace", fontSize: 10, margin: 0, letterSpacing: "0.08em" }}>{t.title}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ backgroundColor: NAVY, padding: "100px 48px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel num="— 07" text="Have Questions? I Have Answers." />
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.4rem, 5vw, 4rem)",
            color: WHITE, marginBottom: 56, lineHeight: 1.05
          }}>
            <GhostHeadline text="No fluff." />{" "}
            <span style={{ color: PINK }}>Just answers.</span>
          </h2>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <button onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: "100%", textAlign: "left", padding: "24px 0",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    backgroundColor: "transparent", border: "none", cursor: "pointer", gap: 16
                  }}>
                  <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: PINK, letterSpacing: "0.15em", flexShrink: 0 }}>{String(i+1).padStart(2,"0")}</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 16, color: open === i ? WHITE : TEXT }}>{faq.q}</span>
                  </div>
                  <span style={{ color: PINK, fontSize: 20, flexShrink: 0, transition: "transform 0.3s", transform: open === i ? "rotate(45deg)" : "none" }}>+</span>
                </button>
                <div style={{
                  maxHeight: open === i ? 300 : 0, overflow: "hidden",
                  transition: "max-height 0.4s ease"
                }}>
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: MID,
                    lineHeight: 1.8, paddingBottom: 24, paddingLeft: 44, margin: 0
                  }}>{faq.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section style={{
      backgroundColor: NAVY2, padding: "120px 48px",
      position: "relative", overflow: "hidden"
    }}>
      {/* Large bg glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 800, height: 400, borderRadius: "50%",
        backgroundColor: PINK, opacity: 0.05,
        filter: "blur(100px)", pointerEvents: "none"
      }} />
      <div style={{ maxWidth: 740, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <Reveal>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: PINK, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 24 }}>
            Let's make it happen
          </p>
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(3rem, 8vw, 7rem)",
            color: WHITE, lineHeight: 0.95, marginBottom: 32
          }}>
            Here's to finally knowing<br />
            <span style={{ color: PINK }}>what's going on</span><br />
            with your ads.
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: MID, lineHeight: 1.7, maxWidth: 500, margin: "0 auto 48px" }}>
            I'll get straight to the point — let's get on a call, look at what you've got, and figure out the fastest path to ads that actually work.
          </p>
          <a href="https://stacycovitz.com/stacy-sp-dc" target="_blank" rel="noopener noreferrer"
            style={{
              display: "inline-block", backgroundColor: PINK, color: WHITE,
              fontFamily: "'DM Mono', monospace", fontWeight: 500,
              fontSize: 13, padding: "20px 52px", borderRadius: 2,
              textDecoration: "none", letterSpacing: "0.12em", textTransform: "uppercase",
              boxShadow: `0 0 60px ${PINK}40`, transition: "all 0.3s"
            }}>
            Strategy? Holy Cow Yes! 🎉
          </a>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: MID, marginTop: 20, letterSpacing: "0.1em" }}>
            XO Stacy
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ backgroundColor: NAVY, padding: "32px 48px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: MID, letterSpacing: "0.08em", margin: 0 }}>
          © {new Date().getFullYear()} Stacy Covitz · Meta Ad Strategist
        </p>
        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
          {[
            { href: "https://facebook.com/stacyandco", label: "Facebook" },
            { href: "https://instagram.com/stacyacovitz", label: "Instagram" },
            { href: "https://www.youtube.com/channel/UCLNuurVVVIxNMjquP0Uw_LQ", label: "YouTube" },
            { href: "https://www.linkedin.com/in/stacycovitz/", label: "LinkedIn" },
            { href: "https://socialgenx.com", label: "SocialGenX" },
          ].map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
              style={{ color: MID, fontFamily: "'DM Mono', monospace", fontSize: 10,
                letterSpacing: "0.1em", textDecoration: "none", textTransform: "uppercase", transition: "color 0.2s" }}>
              {s.label}
            </a>
          ))}
          <a href="https://arshtechguru.square.site" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.15)",
              textDecoration: "none", letterSpacing: "0.08em", padding: "4px 10px",
              border: "1px solid rgba(255,255,255,0.08)", borderRadius: 2 }}>
            ✦ Built by Arsh · Tech Concierge
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function StacyCovitz() {
  return (
    <div style={{ backgroundColor: NAVY, color: TEXT, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: rgba(247,37,133,0.3); color: white; }
        @media (max-width: 640px) {
          .cred-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <Nav />
      <Hero />
      <VideoSection />
      <PainSection />
      <CredSection />
      <OffersSection />
      <PodcastAndCommunity />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}
