/**
 * DEMO PAGE v6 — Built by Arsh Agarwal · Tech Concierge
 * Client: Stacy Covitz — Meta Ad Strategist
 * Design inspiration: Two Fish Creative (two.fish) — dark base, ghost/stacked text,
 * scroll-triggered animations, numbered sequences, bold display typography
 */

import { useState, useEffect, useRef } from "react";
import "./StacyCovitz_v6.css";

// ─── Scroll animation hook ────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function revealDelayClass(delay) {
  if (!delay) return "";
  const key = String(delay).replace(".", "-");
  return `stacy-v6-reveal--delay-${key}`;
}

// ─── Animated reveal wrapper ──────────────────────────────────
function Reveal({ children, delay, direction = "up", className = "" }) {
  const [ref, visible] = useInView();
  const classes = [
    "stacy-v6-reveal",
    `stacy-v6-reveal--${direction}`,
    visible ? "stacy-v6-reveal--visible" : "",
    delay != null ? revealDelayClass(delay) : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes}>
      {children}
    </div>
  );
}

// ─── Ghost headline component ─────────────────────────────────
function GhostHeadline({ text, className = "" }) {
  return (
    <span className={`stacy-v6-ghost-headline ${className}`.trim()}>
      <span aria-hidden="true" className="stacy-v6-ghost-headline__ghost">
        {text}
      </span>
      <span className="stacy-v6-ghost-headline__text">{text}</span>
    </span>
  );
}

// ─── Section label ─────────────────────────────────────────────
function SectionLabel({ num, text }) {
  return (
    <div className="stacy-v6-section-label">
      {num && <span className="stacy-v6-section-label__num">{num}</span>}
      {num && <div className="stacy-v6-section-label__line" />}
      <span className="stacy-v6-section-label__text">{text}</span>
    </div>
  );
}

// ─── Divider ───────────────────────────────────────────────────
function Divider() {
  return <div className="stacy-v6-divider" />;
}

function hideOnImgError(e) {
  e.currentTarget.classList.add("stacy-v6-hide");
}

function hideCredImgError(e) {
  e.currentTarget.classList.add("stacy-v6-hide");
  e.currentTarget.parentElement?.classList.add("stacy-v6-cred-photo--fallback");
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
    n: "01", theme: "dfy", tag: "Done For You",
    title: "White Glove Meta Ads Management",
    price: "From $2,000/mo",
    note: "3-month minimum · Ad spend not included",
    body: "Full-funnel ad management for established brands that want hands-off scaling. Stacy personally handles your creative, testing plan, and weekly performance reporting — using her No-Fluff Framework™. Nothing slips through the cracks.",
    items: ["Full-funnel ad management", "Creative + testing plan", "Weekly performance reporting", "You're never just a number", "Predictable leads and sales"],
    cta: "See Details →", link: "https://stacycovitz.com/home/hire"
  },
  {
    n: "02", theme: "dwy", tag: "Done With You",
    title: "Build — 6-Week Program",
    price: "From $2,500",
    note: "One-time build · No retainer",
    body: "For founders who want an ads system built with support. Launch-ready campaigns plus a clear plan to scale — all built inside Ads Manager together over 6 weeks.",
    items: ["Campaign strategy + plan", "Build support inside Ads Manager", "Weekly support calls (6 weeks)", "Launch-ready at the end", "Clear roadmap to scale"],
    cta: "See Details →", link: "https://stacycovitz.com/home/hire"
  },
  {
    n: "03", theme: "review", tag: "Start Here · $297",
    title: "Ad Readiness Review",
    price: "$297",
    note: "No call · Delivered in 3 business days",
    body: "Not ready for full management? Get a Loom + action plan showing exactly what to fix and what to test next. Tracking, funnel, offer — all checked. Know if you should DIY, build with support, or hire out.",
    items: ["Tracking + funnel/offer check", "Priority fixes + roadmap", "Loom walkthrough delivered", "No call required", "Next-step recommendation"],
    cta: "Reserve Your Spot →", link: "https://stacycovitz.com/order"
  },
  {
    n: "04", theme: "course", tag: "Course",
    title: "ADvisory",
    price: "Self-paced",
    note: "With Jody Milward · Social Charlie",
    body: "The premium 6-module Facebook Ads training built for coaches, consultants, and course creators. Checklists, calculators, and strategies Ad Managers actually use — co-created with Jody Milward, who's managed $4M+ in ad spend.",
    items: ["6 modules + video lessons + worksheets", "Ad spend/revenue calculators", "Avatars, copy, and funnel strategy", "Campaign objectives deep-dive", "Metrics that actually move the needle"],
    cta: "Get ADvisory →", link: "https://learn.stacycovitz.com/advisory"
  }
];

const testimonials = [
  { theme: "client", summary: "Finally reached a follower goal she'd had for years.", quote: "She helped me reach a follower goal I've had for years...", name: "Rachelle L.", title: "Food and Travel Blogger", initial: "R" },
  { theme: "client", summary: "Made it super simple — no overwhelm, just results.", quote: "She made it super simple...", name: "Lynn N.", title: "Content Creator", initial: "L" },
  { theme: "verified", summary: "The expert who tells you the real picture.", quote: "I am so thankful for an expert — NOT paid by Meta — who can give me the real picture of how my social media brand-building and marketing efforts can best be optimized...", name: "Verified Client", title: "Online Business Owner", initial: "V" },
  { theme: "student", summary: "Comprehensive, clear, and miles better than anything else out there.", quote: "ADvisory is an incredible Facebook Ad training! I have been seriously blown away by how comprehensive the content is compared to other courses I have enrolled in. I wish I had this style and quality of content when I was starting out — it would have answered a lot of my questions much more quickly and clearly.", name: "Talia Browne", title: "ADvisory Student", initial: "T" },
  /* MOCK — replace before launch */
  { theme: "mock", summary: "Found the problem in 20 minutes I'd been missing for months.", quote: "I'd been burning money on ads that weren't converting. Stacy audited my account and immediately spotted what was wrong. I wish I'd called her sooner.", name: "Client Name", title: "Course Creator", initial: "C" },
];

const faqs = [
  { q: "Do you guarantee results?", a: "It wouldn't be right to guarantee results — there are too many factors outside anyone's control. What Stacy guarantees is her best work, full attention, and a strategy built specifically for your business. Be skeptical of anyone who promises guaranteed results." },
  { q: "How much do I need to spend on ads?", a: "After your strategy call, Stacy will give a specific recommendation. As a general rule: if you're not in a position to spend at least $500/month on ad spend, we'll talk about other ways to help you first." },
  { q: "How soon will I see results?", a: "You'll start getting data the moment your ads go live. But give yourself 90 days — that's the realistic window to launch, test, optimize, and dial in all the pieces." },
  { q: "Who will actually be working on my ads?", a: "Stacy. Only Stacy. No outsourcing, no junior account managers. That's what White Glove means." },
  { q: "What if I have no idea what kind of ads will work for me?", a: "That's exactly why you book a call. Stacy will look at your offers, assets, budget, and goals — then build a strategy she recommends." },
  { q: "What's the deal with the Pixel?", a: "Install it. Yesterday. 😂 If your Meta Pixel isn't installed and firing correctly, you're running ads completely blind — and it's the first thing Stacy checks." },
];

const credBullets = [
  "🚫  Not a Bro Marketer — the tactics are a nope from me",
  "🛡️  NOT paid by Meta — I'll tell you the real picture",
  "👤  One person working your account. That person is me.",
];

const heroStats = [
  { val: "1", label: "Person working on your account" },
  { val: "90", label: "Days to see real results" },
  { val: "$0", label: "Paid by Meta" },
];

const podcastFeatures = [
  "Ad setup walkthroughs",
  "Budget strategies",
  "Platform updates decoded",
  "Online culture commentary",
];

const communityFeatures = [
  "Free 5-Day Ad Challenge to launch your lead magnet",
  "Free Resource Vault",
  "Live Coffee Hour",
  "Real examples + 'do this next' guidance",
  "Awesome women supporting each other",
];

const footerLinks = [
  { href: "https://facebook.com/stacyandco", label: "Facebook" },
  { href: "https://instagram.com/stacyacovitz", label: "Instagram" },
  { href: "https://www.youtube.com/channel/UCLNuurVVVIxNMjquP0Uw_LQ", label: "YouTube" },
  { href: "https://www.linkedin.com/in/stacycovitz/", label: "LinkedIn" },
  { href: "https://socialgenx.com", label: "SocialGenX" },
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
    <nav className={`stacy-v6-nav${scrolled ? " stacy-v6-nav--scrolled" : ""}`}>
      <div className="stacy-v6-nav__brand">
        <img
          src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/gLIshVcZOgHjCIdfGkBr/media/65f49c2e4fc78ca03cb0bec8.png"
          alt="Stacy Covitz"
          className="stacy-v6-nav__logo"
          onError={hideOnImgError}
        />
      </div>
      <div className="stacy-v6-nav__links">
        <a href="https://facebook.com/stacyandco" target="_blank" rel="noopener noreferrer" className="stacy-v6-nav__social">
          FB
        </a>
        <a href="https://instagram.com/stacyacovitz" target="_blank" rel="noopener noreferrer" className="stacy-v6-nav__social">
          IG
        </a>
        <a
          href="https://stacycovitz.com/stacy-sp-dc"
          target="_blank"
          rel="noopener noreferrer"
          className="stacy-v6-btn-primary stacy-v6-btn-primary--nav"
        >
          Book a Call
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="stacy-v6-hero">
      <div className="stacy-v6-hero__noise" aria-hidden="true" />
      <div className="stacy-v6-hero__glow" aria-hidden="true" />

      <div className="stacy-v6-hero__inner">
        <Reveal delay={0}>
          <SectionLabel text="Meta Ad Strategist · White Glove Management" />
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="stacy-v6-h1">
            <GhostHeadline text="Does it feel" />
            <br />
            <span className="stacy-v6-text-pink">like you're</span>
            <br />
            <GhostHeadline text="shouting into" />
            <br />
            <span className="stacy-v6-text-void">the void?</span>
          </h1>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="stacy-v6-body stacy-v6-body--hero">
            I'll get straight to the point — if your Meta ads aren't working, something is off. You deserve someone who'll actually get in your account, find it, and fix it.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="stacy-v6-btn-row">
            <a
              href="https://stacycovitz.com/stacy-sp-dc"
              target="_blank"
              rel="noopener noreferrer"
              className="stacy-v6-btn-primary"
            >
              I Want To Partner With You →
            </a>
            <a href="#services" className="stacy-v6-btn-ghost">
              See Services ↓
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.5}>
          <div className="stacy-v6-stat-bar">
            {heroStats.map((s) => (
              <div key={s.label}>
                <p className="stacy-v6-stat-bar__val">{s.val}</p>
                <p className="stacy-v6-stat-bar__label">{s.label}</p>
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
    <section className="stacy-v6-section stacy-v6-section--navy2">
      <div className="stacy-v6-container stacy-v6-container--860">
        <Reveal>
          <SectionLabel num="— 01" text="Social Proof" />
          <h2 className="stacy-v6-h2">But don't just take my word for it.</h2>
          <p className="stacy-v6-body stacy-v6-body--sm">
            Watch what <em>Dr. Tarryn MacCarthy</em> has to say...
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="stacy-v6-video-wrap">
            <video
              controls
              poster="https://socialgenx.com/wp-content/uploads/2023/11/stacy-during-masterclass.png"
            >
              <source
                src="https://storage.googleapis.com/msgsndr/gLIshVcZOgHjCIdfGkBr/media/6847624447cd63d45fb6145f.mp4"
                type="video/mp4"
              />
            </video>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="stacy-v6-avatar-row">
            <div className="stacy-v6-avatar">T</div>
            <div>
              <p className="stacy-v6-avatar-row__name">Dr. Tarryn MacCarthy</p>
              <p className="stacy-v6-avatar-row__title">Verified Client</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PainSection() {
  return (
    <section className="stacy-v6-section stacy-v6-section--navy">
      <div className="stacy-v6-container stacy-v6-container--1000">
        <Reveal>
          <SectionLabel num="— 02" text="You're in the right place if..." />
          <h2 className="stacy-v6-h2 stacy-v6-h2--spaced">
            <GhostHeadline text="It's crowded" /> out there
            <br />
            <span className="stacy-v6-text-pink">in digital land.</span>
          </h2>
        </Reveal>
        <div className="stacy-v6-pain-grid">
          {painPoints.map((p) => (
            <Reveal key={p.n}>
              <div className="stacy-v6-pain-card">
                <p className="stacy-v6-pain-card__num">{p.n}</p>
                <h3 className="stacy-v6-pain-card__headline">{p.headline}</h3>
                <p className="stacy-v6-pain-card__body">{p.body}</p>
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
    <section className="stacy-v6-section stacy-v6-section--navy2 stacy-v6-cred-section">
      <div className="stacy-v6-cred-bg-ghost" aria-hidden="true">
        STACY
      </div>

      <div className="stacy-v6-container stacy-v6-container--1000 stacy-v6-relative">
        <div className="stacy-v6-cred-grid">
          <Reveal direction="left">
            <div className="stacy-v6-cred-photo-wrap">
              <div className="stacy-v6-cred-photo">
                <img
                  src="https://socialgenx.com/wp-content/uploads/2023/11/stacy-during-masterclass.png"
                  alt="Stacy Covitz"
                  onError={hideCredImgError}
                />
              </div>
              <div className="stacy-v6-cred-accent" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <div>
              <SectionLabel num="— 03" text="Hi, I'm Stacy" />
              <h2 className="stacy-v6-h2 stacy-v6-h2--cred">
                Not a Bro Marketer.
                <br />
                <span className="stacy-v6-text-pink">Not paid by Meta.</span>
                <br />
                Just results.
              </h2>
              <p className="stacy-v6-body stacy-v6-body--cred">
                I'm a proud Gen Xer who started her business in her 50s after staying home with kids for 20 years. I'm not some social media guru who's got it all figured out. I'm learning — just like you.
              </p>
              <p className="stacy-v6-body stacy-v6-body--cred stacy-v6-body--cred-last">
                What you <em>can</em> count on: I'll act like your nosey Aunt Frieda — getting deep into your business using my <strong>No-Fluff Framework™</strong> — and I'll keep my finger on the pulse of your campaigns every step of the way.
              </p>
              <div className="stacy-v6-cred-bullets">
                {credBullets.map((t) => (
                  <div key={t} className="stacy-v6-cred-bullet">
                    <p>{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function OffersSection() {
  return (
    <section id="services" className="stacy-v6-section stacy-v6-section--navy">
      <div className="stacy-v6-container stacy-v6-container--1060">
        <Reveal>
          <SectionLabel num="— 04" text="My Customized Services" />
          <h2 className="stacy-v6-h2 stacy-v6-h2--offers">
            Every option. One place.
            <br />
            <span className="stacy-v6-text-pink">Your call.</span>
          </h2>
        </Reveal>

        <div className="stacy-v6-offers-grid">
          {offers.map((offer) => (
            <Reveal key={offer.n}>
              <div className={`stacy-v6-offer-card stacy-v6-offer-card--${offer.theme}`}>
                <div className="stacy-v6-offer-card__header">
                  <span className="stacy-v6-offer-card__num">{offer.n}</span>
                  <span className="stacy-v6-offer-card__tag">{offer.tag}</span>
                </div>
                <h3 className="stacy-v6-offer-card__title">{offer.title}</h3>
                <p className="stacy-v6-offer-card__price">{offer.price}</p>
                <p className="stacy-v6-offer-card__note">{offer.note}</p>
                <p className="stacy-v6-offer-card__body">{offer.body}</p>
                <div className="stacy-v6-offer-card__items">
                  {offer.items.map((item) => (
                    <div key={item} className="stacy-v6-offer-card__item">
                      <span className="stacy-v6-offer-card__item-mark">+</span>
                      <span className="stacy-v6-offer-card__item-text">{item}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={offer.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="stacy-v6-btn-outline"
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
    <section className="stacy-v6-section stacy-v6-section--navy">
      <div className="stacy-v6-container stacy-v6-container--1000">
        <Reveal>
          <SectionLabel num="— 05" text="Beyond the Ads Manager" />
          <h2 className="stacy-v6-h2 stacy-v6-h2--podcast">
            More ways to learn.
            <br />
            <span className="stacy-v6-text-pink">Zero bro energy.</span>
          </h2>
        </Reveal>
        <div className="stacy-v6-dual-grid">
          <Reveal delay={0.1}>
            <div className="stacy-v6-panel">
              <p className="stacy-v6-panel__kicker">🎧  PODCAST</p>
              <h3 className="stacy-v6-panel__title">Facebook Ads Quick Tips</h3>
              <p className="stacy-v6-panel__body">
                5-minute episodes. Real, actionable advice on ad setup, budgets, trends, and more — without the tech overload or stale marketing talk. Plus the occasional hot take on Zuck. 😂
              </p>
              <div className="stacy-v6-panel__list">
                {podcastFeatures.map((t) => (
                  <div key={t} className="stacy-v6-panel__list-item">
                    <span className="stacy-v6-panel__list-mark">+</span>
                    <span className="stacy-v6-panel__list-text">{t}</span>
                  </div>
                ))}
              </div>
              <a
                href="https://facebookadsquicktips.buzzsprout.com"
                target="_blank"
                rel="noopener noreferrer"
                className="stacy-v6-btn-outline stacy-v6-btn-outline--podcast"
              >
                Listen Now →
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="stacy-v6-panel stacy-v6-panel--community">
              <p className="stacy-v6-panel__kicker">🔥  FREE COMMUNITY</p>
              <h3 className="stacy-v6-panel__title stacy-v6-panel__title--community">Gen X Ads Community</h3>
              <p className="stacy-v6-panel__meta">47 MEMBERS · FREE · SKOOL</p>
              <p className="stacy-v6-panel__body">
                For smart, action-taking women who want ads and strategy explained clearly — with humor, real talk, and zero 10x bro nonsense. Ads the real way.
              </p>
              <div className="stacy-v6-panel__list">
                {communityFeatures.map((t) => (
                  <div key={t} className="stacy-v6-panel__list-item">
                    <span className="stacy-v6-panel__list-mark">✅</span>
                    <span className="stacy-v6-panel__list-text">{t}</span>
                  </div>
                ))}
              </div>
              <a
                href="https://www.skool.com/ads-genx/about"
                target="_blank"
                rel="noopener noreferrer"
                className="stacy-v6-btn-primary stacy-v6-btn-primary--block"
              >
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
    <section className="stacy-v6-section stacy-v6-section--navy2">
      <div className="stacy-v6-container stacy-v6-container--1000">
        <Reveal>
          <SectionLabel num="— 06" text="Kind Words From Happy Clients" />
          <h2 className="stacy-v6-h2 stacy-v6-h2--podcast">
            Don't just take
            <br />
            <span className="stacy-v6-text-pink">my word for it.</span>
          </h2>
        </Reveal>
        <div className="stacy-v6-testimonials-grid">
          {testimonials.map((t) => (
            <Reveal key={`${t.name}-${t.initial}`}>
              <div className={`stacy-v6-testimonial-card stacy-v6-testimonial-card--${t.theme}`}>
                <div className="stacy-v6-testimonial-card__stars" aria-hidden="true">
                  {[...Array(5)].map((_, s) => (
                    <span key={s} className="stacy-v6-testimonial-card__star">
                      ★
                    </span>
                  ))}
                </div>
                <p className="stacy-v6-testimonial-card__summary">&ldquo;{t.summary}&rdquo;</p>
                <p className="stacy-v6-testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="stacy-v6-testimonial-card__footer">
                  <div className="stacy-v6-avatar stacy-v6-avatar--sm stacy-v6-testimonial-card__avatar">
                    {t.initial}
                  </div>
                  <div>
                    <p className="stacy-v6-testimonial-card__name">{t.name}</p>
                    <p className="stacy-v6-testimonial-card__role">{t.title}</p>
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
    <section className="stacy-v6-section stacy-v6-section--navy">
      <div className="stacy-v6-container stacy-v6-container--720">
        <Reveal>
          <SectionLabel num="— 07" text="Have Questions? I Have Answers." />
          <h2 className="stacy-v6-h2 stacy-v6-h2--faq">
            <GhostHeadline text="No fluff." />{" "}
            <span className="stacy-v6-text-pink">Just answers.</span>
          </h2>
        </Reveal>
        <div className="stacy-v6-faq-list">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q}>
              <div className={`stacy-v6-faq-item${open === i ? " stacy-v6-faq-item--open" : ""}`}>
                <button
                  type="button"
                  className="stacy-v6-faq-item__trigger"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <div className="stacy-v6-faq-item__trigger-inner">
                    <span className="stacy-v6-faq-item__num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="stacy-v6-faq-item__question">{faq.q}</span>
                  </div>
                  <span className="stacy-v6-faq-item__icon" aria-hidden="true">
                    +
                  </span>
                </button>
                <div className="stacy-v6-faq-item__panel">
                  <p className="stacy-v6-faq-item__answer">{faq.a}</p>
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
    <section className="stacy-v6-section stacy-v6-section--navy2 stacy-v6-section--cta stacy-v6-cta-section">
      <div className="stacy-v6-cta-glow" aria-hidden="true" />
      <div className="stacy-v6-container stacy-v6-container--740 stacy-v6-cta-inner">
        <Reveal>
          <p className="stacy-v6-eyebrow">Let&apos;s make it happen</p>
          <h2 className="stacy-v6-h2 stacy-v6-h2--cta">
            Here&apos;s to finally knowing
            <br />
            <span className="stacy-v6-text-pink">what&apos;s going on</span>
            <br />
            with your ads.
          </h2>
          <p className="stacy-v6-body stacy-v6-body--cta">
            I&apos;ll get straight to the point — let&apos;s get on a call, look at what you&apos;ve got, and figure out the fastest path to ads that actually work.
          </p>
          <a
            href="https://stacycovitz.com/stacy-sp-dc"
            target="_blank"
            rel="noopener noreferrer"
            className="stacy-v6-btn-primary stacy-v6-btn-primary--lg"
          >
            Strategy? Holy Cow Yes! 🎉
          </a>
          <p className="stacy-v6-eyebrow stacy-v6-eyebrow--footer-note">XO Stacy</p>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="stacy-v6-footer">
      <div className="stacy-v6-container stacy-v6-container--1060 stacy-v6-footer__inner">
        <p className="stacy-v6-footer__copy">
          © {new Date().getFullYear()} Stacy Covitz · Meta Ad Strategist
        </p>
        <div className="stacy-v6-footer__links">
          {footerLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="stacy-v6-footer__link"
            >
              {s.label}
            </a>
          ))}
          <a
            href="https://arshtechguru.square.site"
            target="_blank"
            rel="noopener noreferrer"
            className="stacy-v6-footer__credit"
          >
            ✦ Built by Arsh · Tech Concierge
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function StacyCovitz() {
  return (
    <div className="stacy-v6-page">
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
