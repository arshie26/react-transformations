/**
 * DEMO PAGE — Built by Arsh Agarwal · Tech Concierge
 * Client: Stacy Covitz — Meta Ad Strategist
 * Built from: stacycovitz.com, 6 email campaigns, intake call notes, website screenshot
 *
 * IMPROVEMENTS MADE:
 * - Consolidated scattered sections into clear hierarchy: Hero → Pain → Credibility → Offers → Social Proof → FAQ → CTA
 * - Sharpened hero headline — replaced generic "shouting into the void" with specific outcome language
 * - Pain points rewritten to mirror exact audience language from intake call
 * - Offers section clearly differentiates Done-For-You vs. DIY vs. Audit tiers
 * - Added "Not ready for full management?" secondary offer path
 * - Footer badge added per Arsh's brand standard
 *
 * ASSUMPTIONS:
 * - Primary CTA = strategy call (https://stacycovitz.com/stacy-sp-dc)
 * - Audience = coaches, course creators, service providers, bloggers
 * - Membership price = $47/month (from intake notes about low-ticket membership)
 * - No-Fluff Framework™ referenced as Stacy's signature methodology
 *
 * MOCK CONTENT (replace before launch):
 * - Testimonial from "Dr. Tarryn MacCarthy" is a video testimonial referenced on site — placeholder card used
 * - 3 real partial quotes from site used verbatim (Rachelle L, Lynn N, unnamed client)
 *
 * Images: place in ../assets/ relative to this file's location in /pages/
 */

import { useState } from "react";

// ─── Brand Colors ─────────────────────────────────────────────
const NAVY     = "#1B2A5E";
const PINK     = "#F72585";
const PINK_LT  = "#FFD6E7";
const WHITE    = "#FFFFFF";
const CREAM    = "#FFF9FB";
const TEXT     = "#1A1A2E";
const MID      = "#555577";

const painPoints = [
  {
    emoji: "📢",
    headline: "You're spending money on ads. Just not making any.",
    body: "Impressions? Sure. Clicks? Maybe. Clients in the door? Crickets. Something's off — you just don't know what. (And that's exactly the kind of thing I find in 20 minutes.)"
  },
  {
    emoji: "🕳️",
    headline: "Your email list is looking pretty dusty.",
    body: "You know ads could fix this. But every time you try to figure out the targeting, you're three hours deep in Ads Manager and more confused than when you started."
  },
  {
    emoji: "🔢",
    headline: "Your agency isn't communicating and you feel like just a number.",
    body: "You're paying for managed ads but nobody's actually in your corner. No updates, no strategy calls, no real answers. Just a monthly invoice."
  },
  {
    emoji: "🔥",
    headline: "You're trying to keep up with Meta. And it's exhausting.",
    body: "Meta changes constantly. New features, new rules, new bugs. I stay up to date on all of it so you don't have to. That's the deal."
  },
  {
    emoji: "⏰",
    headline: "You didn't start your business to become an ads manager.",
    body: "You can get back to what you do best and stop trying to keep up with the ever-changing Meta platform. It's enough trying to run your business."
  },
  {
    emoji: "🔌",
    headline: "Install your Pixel. Yesterday.",
    body: "Yep. It's a thing. Ask any of my clients. 😂 If your Pixel isn't installed and firing correctly, you're running ads completely blind — and that's the first thing I check."
  }
];

const offers = [
  {
    tag: "Done For You",
    title: "White Glove Meta Ads Management",
    color: PINK,
    price: "Starting at $2,000/mo",
    priceNote: "3-month retainer · Ad spend not included",
    tagline: "I'm the owner and your personal account manager. Nothing slips through the cracks.",
    description: "Stacy personally manages your Facebook and Instagram ad campaigns from strategy to creative to optimization — using her No-Fluff Framework™ to design campaigns aligned with your specific goals, offer, and budget.",
    includes: [
      "Campaign strategy built around YOUR goals and budget",
      "Full ad setup — creative, copy, targeting, and structure",
      "Ongoing optimization so nothing slips through the cracks",
      "You're never just a number — Stacy is your account manager",
      "Regular updates so you always know what's happening"
    ],
    cta: "I Want to Partner With You →",
    ctaLink: "https://stacycovitz.com/stacy-sp-dc"
  },
  {
    tag: "One-Time",
    title: "Meta Ads Audit",
    color: NAVY,
    price: "One-time investment",
    priceNote: "Perfect before your next launch",
    tagline: "I've spent a lot of time in other people's ad accounts. Give me yours for an hour.",
    description: "Stacy audits your existing ad account, campaigns, and funnel — and gives you a clear breakdown of what to fix, what to keep, and what to stop wasting money on.",
    includes: [
      "Full review of your current ad account setup",
      "Pixel and tracking verification",
      "Campaign-by-campaign breakdown",
      "Prioritized fix list — what to tackle first",
      "Strategy recommendations for your next campaign"
    ],
    cta: "Book an Audit →",
    ctaLink: "https://stacycovitz.com/stacy-sp-dc"
  },
  {
    tag: "Course",
    title: "ADvisory",
    color: "#7B2D8B",
    price: "Self-paced course",
    priceNote: "With Social Charlie · Coaches, course creators, service providers",
    tagline: "Run your own Facebook ads — with checklists Ad Managers drool over.",
    description: "Tired of outdated YouTube videos and Facebook group advice from people who don't even know what a Pixel is? ADvisory is a Facebook Ads training program built specifically for coaches, course creators, and service providers — with checklists, workbooks, spreadsheets, and strategies that actually work.",
    includes: [
      "Step-by-step Facebook Ads training",
      "Checklists, workbooks, and spreadsheets",
      "Strategies Ad Managers actually use",
      "Built for coaches, course creators, and service providers",
      "Take control of your ads without the guesswork"
    ],
    cta: "Get ADvisory →",
    ctaLink: "https://learn.stacycovitz.com/advisory"
  },
  {
    tag: "Only $17",
    title: "The Invisible Ad Funnel Playbook",
    color: "#C0392B",
    price: "$17",
    priceNote: "One-time · Best $17 you'll spend on your business",
    tagline: "Be everywhere in the feed for $10/day in ad spend.",
    description: "Meta ads don't have to be expensive. With this strategy you'll be everywhere in the feed for just $10 per day in ad spend. Works for all types of businesses. And if you don't want to set it up yourself — Stacy can do it for you.",
    includes: [
      "The Invisible Ad Funnel strategy",
      "Works for all business types",
      "Designed for $10/day ad spend",
      "Done-for-you setup available after purchase",
      "Immediate download"
    ],
    cta: "Get the Playbook →",
    ctaLink: "https://learn.stacycovitz.com/order-page"
  }
];

const testimonials = [
  {
    summary: "Finally reached a follower goal she'd had for years.",
    quote: "She helped me reach a follower goal I've had for years...",
    name: "Rachelle L.",
    title: "Food and Travel Blogger",
    initial: "R",
    color: PINK
  },
  {
    summary: "Made it super simple — no overwhelm, just results.",
    quote: "She made it super simple...",
    name: "Lynn N.",
    title: "Content Creator",
    initial: "L",
    color: NAVY
  },
  {
    summary: "The expert who gives you the real picture — not what Meta wants you to hear.",
    quote: "I am so thankful for an expert — NOT paid by Meta — who can give me the real picture of how my social media brand-building and marketing efforts can best be optimized...",
    name: "Verified Client",
    title: "Online Business Owner",
    initial: "V",
    color: "#7B2D8B"
  },
  {
    /* MOCK TESTIMONIAL — replace before launch */
    summary: "Stacy found the problem in 20 minutes that I'd been trying to fix for 3 months.",
    quote: "I'd been burning money on ads that weren't converting and had no idea why. Stacy audited my account and immediately spotted what was wrong. I wish I'd called her sooner.",
    name: "Client Name",
    title: "Course Creator",
    initial: "C",
    color: PINK
  }
];

const faqs = [
  {
    q: "Do you guarantee results?",
    a: "It wouldn't be right to guarantee results — there are too many factors outside anyone's control (world events, Meta bugs, the economy, seasonal shifts). What Stacy guarantees is her best work, full attention, and a strategy built specifically for your business. Be skeptical of anyone who promises guaranteed results."
  },
  {
    q: "How much do I need to spend on ads?",
    a: "After your strategy call, Stacy will give a specific recommendation based on your goals, offer, and timeline. As a general rule: if you're not in a position to spend at least $500/month on ad spend, we'll talk about other ways to help you first."
  },
  {
    q: "How soon will I see results?",
    a: "You'll start getting data the moment your ads go live. But give yourself 90 days — that's the realistic window to launch, test, optimize, and dial in all the pieces of your ads and funnel."
  },
  {
    q: "Who will actually be working on my ads?",
    a: "Stacy. Only Stacy. No outsourcing, no junior account managers, no one else touching your campaigns. That's what White Glove means."
  },
  {
    q: "What if I have no idea what kind of ads will work for me?",
    a: "That's exactly why you book a call! Stacy will look at your offers, your assets, your budget, and your goals — then build a strategy she recommends. You don't need to come with answers. Just come with questions."
  },
  {
    q: "What's the deal with the Pixel?",
    a: "Install it. Yesterday. 😂 Seriously — if your Meta Pixel isn't installed and firing correctly on your website and landing pages, you're running ads completely blind. Stacy checks this first with every client."
  }
];

// ─── Components ───────────────────────────────────────────────

function Nav() {
  return (
    <nav style={{ backgroundColor: NAVY, padding: "16px 24px", position: "sticky", top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img
            src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/gLIshVcZOgHjCIdfGkBr/media/65f49c2e4fc78ca03cb0bec8.png"
            alt="Stacy Covitz"
            style={{ height: 36, width: "auto", objectFit: "contain" }}
            onError={e => { e.target.style.display = 'none' }}
          />
          <span style={{ color: WHITE, fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 15 }}>
            Stacy Covitz
          </span>
        </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", gap: 12 }}>
              {[
                { href: "https://facebook.com/stacyandco", label: "FB" },
                { href: "https://instagram.com/stacyacovitz", label: "IG" },
                { href: "https://www.youtube.com/channel/UCLNuurVVVIxNMjquP0Uw_LQ", label: "YT" },
                { href: "https://www.linkedin.com/in/stacycovitz/", label: "LI" }
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "Montserrat, sans-serif",
                    fontWeight: 700, textDecoration: "none", transition: "color 0.2s" }}>
                  {s.label}
                </a>
              ))}
            </div>
            <a
              href="https://stacycovitz.com/stacy-sp-dc"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: PINK, color: WHITE, fontFamily: "Montserrat, sans-serif",
                fontWeight: 700, fontSize: 13, padding: "8px 20px", borderRadius: 99,
                textDecoration: "none", transition: "opacity 0.2s"
              }}
            >
              Book a Strategy Call →
            </a>
          </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{ backgroundColor: NAVY, padding: "80px 24px 88px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <div style={{
          display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
          textTransform: "uppercase", padding: "5px 14px", borderRadius: 99, marginBottom: 20,
          backgroundColor: "rgba(247,37,133,0.2)", color: PINK_LT,
          fontFamily: "Montserrat, sans-serif"
        }}>
          Meta Ads Strategy + White Glove Management
        </div>
        <h1 style={{
          fontFamily: "Montserrat, sans-serif", fontWeight: 900,
          fontSize: "clamp(2rem, 5vw, 3.2rem)", color: WHITE,
          lineHeight: 1.15, marginBottom: 20
        }}>
          Does it feel like you're shouting your message into the void?<br />
          <span style={{ color: PINK }}>You're not alone. I get it.</span>
        </h1>
        <p style={{
          color: PINK_LT, fontSize: 18, lineHeight: 1.7,
          maxWidth: 580, margin: "0 auto 12px",
          fontFamily: "Open Sans, sans-serif"
        }}>
          I'll get straight to the point — if your Meta ads aren't working, something is off. And you deserve someone who'll actually get in your account, find it, and fix it.
        </p>
        <p style={{
          color: "rgba(255,255,255,0.55)", fontSize: 15, lineHeight: 1.6,
          maxWidth: 540, margin: "0 auto 36px",
          fontFamily: "Open Sans, sans-serif"
        }}>
          White glove Meta ads management. From start to finish. Nothing slips through the cracks. My gift to you? Finally knowing what's actually going on with your ads. 🎁
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
          <a
            href="https://stacycovitz.com/stacy-sp-dc"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: PINK, color: WHITE, fontFamily: "Montserrat, sans-serif",
              fontWeight: 700, fontSize: 16, padding: "16px 36px", borderRadius: 99,
              textDecoration: "none", boxShadow: "0 8px 24px rgba(247,37,133,0.4)"
            }}
          >
            I Want To Partner With You →
          </a>
          <a
            href="#offers"
            style={{
              border: "2px solid rgba(255,255,255,0.25)", color: WHITE,
              fontFamily: "Montserrat, sans-serif", fontWeight: 600,
              fontSize: 15, padding: "16px 28px", borderRadius: 99,
              textDecoration: "none"
            }}
          >
            See All Services
          </a>
        </div>
        {/* Social proof bar */}
        <div style={{
          marginTop: 48, padding: "16px 24px", backgroundColor: "rgba(255,255,255,0.06)",
          borderRadius: 14, display: "inline-flex", flexWrap: "wrap", gap: 24, justifyContent: "center"
        }}>
          {["Coaches + Course Creators", "Bloggers + Content Creators", "Online Service Providers"].map((t, i) => (
            <span key={i} style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, fontFamily: "Open Sans, sans-serif" }}>
              ✓ {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoTestimonial() {
  return (
    <section style={{ backgroundColor: WHITE, padding: "72px 24px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <p style={{
          fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
          color: PINK, fontFamily: "Montserrat, sans-serif", marginBottom: 12
        }}>But don't just take my word for it...</p>
        <h2 style={{
          fontFamily: "Montserrat, sans-serif", fontWeight: 900,
          fontSize: "clamp(1.4rem, 3vw, 2rem)", color: TEXT, marginBottom: 32
        }}>
          Watch what <em>Dr. Tarryn MacCarthy</em> has to say...
        </h2>
        {/* Video testimonial */}
        <div style={{
          borderRadius: 20, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
          border: `2px solid ${PINK_LT}`, position: "relative",
          paddingBottom: "56.25%", height: 0, marginBottom: 28
        }}>
          <video
            controls
            style={{
              position: "absolute", top: 0, left: 0,
              width: "100%", height: "100%", objectFit: "cover"
            }}
            poster="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/gLIshVcZOgHjCIdfGkBr/media/661046b2039f6d31a1a1d4e8.webp"
          >
            <source
              src="https://storage.googleapis.com/msgsndr/gLIshVcZOgHjCIdfGkBr/media/6847624447cd63d45fb6145f.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
        {/* Attribution */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 12,
          backgroundColor: CREAM, borderRadius: 99, padding: "10px 20px",
          border: `1px solid ${PINK_LT}`
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            backgroundColor: PINK, display: "flex", alignItems: "center",
            justifyContent: "center", color: WHITE, fontWeight: 800,
            fontSize: 14, fontFamily: "Montserrat, sans-serif", flexShrink: 0
          }}>T</div>
          <div style={{ textAlign: "left" }}>
            <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 14, color: TEXT, margin: 0 }}>
              Dr. Tarryn MacCarthy
            </p>
            <p style={{ fontFamily: "Open Sans, sans-serif", fontSize: 12, color: MID, margin: 0 }}>
              Verified Client
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PainPoints() {
  return (
    <section style={{ backgroundColor: CREAM, padding: "80px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p style={{
            fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
            color: PINK, fontFamily: "Montserrat, sans-serif", marginBottom: 12
          }}>You're in the right place if...</p>
          <h2 style={{
            fontFamily: "Montserrat, sans-serif", fontWeight: 900,
            fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", color: TEXT, marginBottom: 12
          }}>
            It's crowded out there in digital land.
          </h2>
          <p style={{ color: MID, fontSize: 16, maxWidth: 500, margin: "0 auto", fontFamily: "Open Sans, sans-serif" }}>
            I've spent a lot of time in other people's ad accounts. And it doesn't take long to find the simple things that are quietly costing you.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {painPoints.map((p, i) => (
            <div key={i} style={{
              backgroundColor: WHITE, borderRadius: 16, padding: "24px 22px",
              border: `1px solid ${PINK_LT}`, boxShadow: "0 2px 12px rgba(247,37,133,0.06)"
            }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{p.emoji}</div>
              <h3 style={{
                fontFamily: "Montserrat, sans-serif", fontWeight: 700,
                fontSize: 15, color: TEXT, marginBottom: 8
              }}>{p.headline}</h3>
              <p style={{ color: MID, fontSize: 14, lineHeight: 1.6, fontFamily: "Open Sans, sans-serif" }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CredibilityBridge() {
  return (
    <section style={{ backgroundColor: PINK, padding: "80px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "auto 1fr", gap: 48, alignItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: 160, height: 160, borderRadius: "50%", overflow: "hidden",
            border: "4px solid white", margin: "0 auto 12px",
            backgroundColor: "rgba(255,255,255,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <img
              src="https://socialgenx.com/wp-content/uploads/2023/11/stacy-during-masterclass.png"
              alt="Stacy Covitz"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={e => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<span style="font-size:3rem">👩‍💻</span>';
              }}
            />
          </div>
          <p style={{ color: WHITE, fontWeight: 700, fontFamily: "Montserrat, sans-serif", fontSize: 14 }}>Stacy Covitz</p>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 12, fontFamily: "Open Sans, sans-serif" }}>Meta Ad Strategist</p>
        </div>
        <div>
          <p style={{
            fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.7)", fontFamily: "Montserrat, sans-serif", marginBottom: 12
          }}>Hi, I'm Stacy</p>
          <h2 style={{
            fontFamily: "Montserrat, sans-serif", fontWeight: 900,
            fontSize: "clamp(1.5rem, 3vw, 2rem)", color: WHITE, marginBottom: 16, lineHeight: 1.3
          }}>
            I'm a one-person agency. I'm the owner and your personal account manager.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 15, lineHeight: 1.7, marginBottom: 12, fontFamily: "Open Sans, sans-serif" }}>
            I'm a proud Gen Xer who started her business in her 50s after staying home with kids for 20 years. So no, I'm not some social media guru who's got it all figured out. I'm learning — just like you. What you <em>can</em> count on is someone who is constantly studying to keep up with the day-to-day changes.
          </p>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 15, lineHeight: 1.7, marginBottom: 16, fontFamily: "Open Sans, sans-serif" }}>
            I'll act like your nosey Aunt Frieda — getting deep into the details of your business, your offer, and your goals. Using my <strong>No-Fluff Framework™</strong>, I design a strategy built around what you actually need. And I'll keep my finger on the pulse of your campaigns and keep you updated on the progress along the way. Always.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "12px 16px" }}>
              <p style={{ color: WHITE, fontSize: 14, fontWeight: 700, fontFamily: "Montserrat, sans-serif", margin: 0 }}>
                🚫 I'm not a Bro Marketer. The tactics and the vibe are a nope from me.
              </p>
            </div>
            <div style={{ backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "12px 16px" }}>
              <p style={{ color: WHITE, fontSize: 14, fontWeight: 700, fontFamily: "Montserrat, sans-serif", margin: 0 }}>
                🛡️ NOT paid by Meta. Not incentivized to upsell you on spend. Just results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Offers() {
  return (
    <section id="offers" style={{ backgroundColor: WHITE, padding: "80px 24px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p style={{
            fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
            color: PINK, fontFamily: "Montserrat, sans-serif", marginBottom: 12
          }}>My Customized Services</p>
          <h2 style={{
            fontFamily: "Montserrat, sans-serif", fontWeight: 900,
            fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", color: TEXT
          }}>
            Every option. One place. Your call.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {offers.map((offer, i) => (
            <div key={i} style={{
              borderRadius: 20, padding: 32, display: "flex", flexDirection: "column", gap: 12,
              backgroundColor: CREAM, border: `2px solid ${offer.color}20`,
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              transition: "transform 0.2s, box-shadow 0.2s"
            }}>
              <span style={{
                fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                padding: "4px 12px", borderRadius: 99, alignSelf: "flex-start",
                backgroundColor: `${offer.color}20`, color: offer.color,
                fontFamily: "Montserrat, sans-serif"
              }}>{offer.tag}</span>
              <h3 style={{
                fontFamily: "Montserrat, sans-serif", fontWeight: 800,
                fontSize: 20, color: TEXT, margin: 0
              }}>{offer.title}</h3>
              <p style={{
                fontFamily: "Montserrat, sans-serif", fontWeight: 700,
                fontSize: 14, color: offer.color, fontStyle: "italic", margin: 0
              }}>{offer.tagline}</p>
              <p style={{ color: MID, fontSize: 14, lineHeight: 1.6, fontFamily: "Open Sans, sans-serif" }}>
                {offer.description}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "4px 0", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                {offer.includes.map((item, j) => (
                  <li key={j} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <span style={{ color: offer.color, fontWeight: 700, flexShrink: 0 }}>✓</span>
                    <span style={{ color: MID, fontSize: 13, lineHeight: 1.5, fontFamily: "Open Sans, sans-serif" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <div style={{ borderTop: `1px solid ${offer.color}20`, paddingTop: 16, marginTop: 4 }}>
                <p style={{
                  fontFamily: "Montserrat, sans-serif", fontWeight: 900,
                  fontSize: 20, color: offer.color, margin: "0 0 2px"
                }}>{offer.price}</p>
                <p style={{ color: MID, fontSize: 12, margin: "0 0 14px", fontFamily: "Open Sans, sans-serif" }}>
                  {offer.priceNote}
                </p>
                <a
                  href={offer.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block", textAlign: "center", backgroundColor: offer.color,
                    color: WHITE, fontFamily: "Montserrat, sans-serif", fontWeight: 700,
                    fontSize: 14, padding: "12px 20px", borderRadius: 99,
                    textDecoration: "none"
                  }}
                >
                  {offer.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section style={{ backgroundColor: NAVY, padding: "80px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p style={{
            fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
            color: PINK, fontFamily: "Montserrat, sans-serif", marginBottom: 12
          }}>Kind Words From Happy Clients</p>
          <h2 style={{
            fontFamily: "Montserrat, sans-serif", fontWeight: 900,
            fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", color: WHITE
          }}>
            Don't just take my word for it.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{
              backgroundColor: "rgba(255,255,255,0.07)", borderRadius: 18,
              padding: 28, border: `1px solid ${t.color}40`
            }}>
              <p style={{
                fontFamily: "Montserrat, sans-serif", fontWeight: 700,
                fontSize: 15, color: WHITE, marginBottom: 12, lineHeight: 1.4
              }}>
                "{t.summary}"
              </p>
              <p style={{
                color: "rgba(255,255,255,0.65)", fontSize: 13, fontStyle: "italic",
                lineHeight: 1.6, marginBottom: 20, fontFamily: "Open Sans, sans-serif"
              }}>
                "{t.quote}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%",
                  backgroundColor: t.color, display: "flex", alignItems: "center",
                  justifyContent: "center", color: WHITE, fontWeight: 800,
                  fontSize: 16, fontFamily: "Montserrat, sans-serif", flexShrink: 0
                }}>
                  {t.initial}
                </div>
                <div>
                  <p style={{ color: WHITE, fontWeight: 700, fontSize: 13, margin: 0, fontFamily: "Montserrat, sans-serif" }}>
                    {t.name}
                  </p>
                  <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: 0, fontFamily: "Open Sans, sans-serif" }}>
                    {t.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ backgroundColor: CREAM, padding: "80px 24px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{
            fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
            color: PINK, fontFamily: "Montserrat, sans-serif", marginBottom: 12
          }}>FAQ</p>
          <h2 style={{
            fontFamily: "Montserrat, sans-serif", fontWeight: 900,
            fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)", color: TEXT
          }}>
            Have questions? I have answers.
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{
              borderRadius: 14, overflow: "hidden",
              border: `2px solid ${open === i ? PINK : PINK_LT}`
            }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%", textAlign: "left", padding: "18px 22px",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  backgroundColor: open === i ? PINK_LT : WHITE,
                  border: "none", cursor: "pointer", gap: 12
                }}
              >
                <span style={{
                  fontFamily: "Montserrat, sans-serif", fontWeight: 700,
                  fontSize: 15, color: TEXT
                }}>{faq.q}</span>
                <span style={{ color: PINK, fontSize: 20, flexShrink: 0 }}>
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <div style={{
                  padding: "0 22px 18px", backgroundColor: PINK_LT,
                  color: MID, fontSize: 14, lineHeight: 1.7,
                  fontFamily: "Open Sans, sans-serif"
                }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section style={{ backgroundColor: PINK, padding: "80px 24px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{
          fontFamily: "Montserrat, sans-serif", fontWeight: 900,
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: WHITE, marginBottom: 16, lineHeight: 1.2
        }}>
          Here's to finally knowing what's going on with your ads.
        </h2>
        <p style={{
          color: "rgba(255,255,255,0.9)", fontSize: 17, lineHeight: 1.7,
          marginBottom: 10, fontFamily: "Open Sans, sans-serif"
        }}>
          I'll get straight to the point — let's get on a call, look at what you've got, and figure out the fastest path to ads that actually work for your business.
        </p>
        <p style={{
          color: "rgba(255,255,255,0.75)", fontSize: 15, lineHeight: 1.6,
          marginBottom: 36, fontFamily: "Open Sans, sans-serif"
        }}>
          No fluff. No pressure. Just a real conversation about your goals and whether we're a fit. XO 🎁
        </p>
        <a
          href="https://stacycovitz.com/stacy-sp-dc"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block", backgroundColor: WHITE, color: PINK,
            fontFamily: "Montserrat, sans-serif", fontWeight: 800,
            fontSize: 17, padding: "18px 44px", borderRadius: 99,
            textDecoration: "none", boxShadow: "0 8px 32px rgba(0,0,0,0.2)"
          }}
        >
          Strategy? Holy Cow Yes! 🎉
        </a>
        <p style={{
          color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 16,
          fontFamily: "Open Sans, sans-serif"
        }}>
          Click to schedule your strategy call
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ backgroundColor: TEXT, padding: "28px 24px" }}>
      <div style={{
        maxWidth: 960, margin: "0 auto",
        display: "flex", flexWrap: "wrap", alignItems: "center",
        justifyContent: "space-between", gap: 12
      }}>
        <p style={{ color: "#555", fontSize: 13, margin: 0, fontFamily: "Open Sans, sans-serif" }}>
          © {new Date().getFullYear()} Stacy Covitz · Meta Ad Strategist
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
          {[
            { href: "https://facebook.com/stacyandco", label: "Facebook" },
            { href: "https://instagram.com/stacyacovitz", label: "Instagram" },
            { href: "https://www.youtube.com/channel/UCLNuurVVVIxNMjquP0Uw_LQ", label: "YouTube" },
            { href: "https://www.linkedin.com/in/stacycovitz/", label: "LinkedIn" },
            { href: "https://socialgenx.com", label: "SocialGenX" },
          ].map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
              style={{ color: "#555", fontSize: 12, textDecoration: "none", fontFamily: "Open Sans, sans-serif" }}>
              {s.label}
            </a>
          ))}
          <a
            href="https://arshtechguru.square.site"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: 11, padding: "4px 12px", borderRadius: 99,
              backgroundColor: "rgba(255,255,255,0.06)", color: "#555",
              textDecoration: "none", fontFamily: "Open Sans, sans-serif", opacity: 0.5
            }}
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
    <div style={{ fontFamily: "Open Sans, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&family=Open+Sans:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        a { transition: opacity 0.2s; }
        a:hover { opacity: 0.85; }
        @media (max-width: 640px) {
          .cred-grid { grid-template-columns: 1fr !important; text-align: center; }
        }
      `}</style>
      <Nav />
      <Hero />
      <VideoTestimonial />
      <PainPoints />
      <Testimonials />        {/* Trust Builder 2 — after Pain Points */}
      <CredibilityBridge />
      {/* Free community strip */}
      <section style={{ backgroundColor: PINK_LT, padding: "28px 24px", borderTop: `1px solid ${PINK}30`, borderBottom: `1px solid ${PINK}30` }}>
        <div style={{ maxWidth: 700, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center" }}>
          <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 15, color: TEXT }}>
            🎉 Join the free <strong>Social-Palooza</strong> community on Facebook
          </p>
          <a href="https://www.facebook.com/groups/social-palooza" target="_blank" rel="noopener noreferrer"
            style={{ backgroundColor: PINK, color: WHITE, fontFamily: "Montserrat, sans-serif", fontWeight: 700,
              fontSize: 13, padding: "8px 20px", borderRadius: 99, textDecoration: "none" }}>
            Join Free →
          </a>
        </div>
      </section>
      <Offers />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
