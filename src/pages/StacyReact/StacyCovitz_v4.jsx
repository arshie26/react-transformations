/**
 * DEMO PAGE — Built by Arsh Agarwal · Tech Concierge
 * Client: Stacy Covitz — Meta Ad Strategist
 */

import { useState } from "react";
import "./StacyCovitz_v4.css";

const painPoints = [
  {
    emoji: "📢",
    headline: "You're spending money on ads. Just not making any.",
    body: "Impressions? Sure. Clicks? Maybe. Clients in the door? Crickets. Something's off — you just don't know what. (And that's exactly the kind of thing I find in 20 minutes.)",
  },
  {
    emoji: "🕳️",
    headline: "Your email list is looking pretty dusty.",
    body: "You know ads could fix this. But every time you try to figure out the targeting, you're three hours deep in Ads Manager and more confused than when you started.",
  },
  {
    emoji: "🔢",
    headline: "Your agency isn't communicating and you feel like just a number.",
    body: "You're paying for managed ads but nobody's actually in your corner. No updates, no strategy calls, no real answers. Just a monthly invoice.",
  },
  {
    emoji: "🔥",
    headline: "You're trying to keep up with Meta. And it's exhausting.",
    body: "Meta changes constantly. New features, new rules, new bugs. I stay up to date on all of it so you don't have to. That's the deal.",
  },
  {
    emoji: "⏰",
    headline: "You didn't start your business to become an ads manager.",
    body: "You can get back to what you do best and stop trying to keep up with the ever-changing Meta platform. It's enough trying to run your business.",
  },
  {
    emoji: "🔌",
    headline: "Install your Pixel. Yesterday.",
    body: "Yep. It's a thing. Ask any of my clients. 😂 If your Pixel isn't installed and firing correctly, you're running ads completely blind — and that's the first thing I check.",
  },
];

const offers = [
  {
    tag: "Done For You",
    title: "White Glove Meta Ads Management",
    theme: "pink",
    price: "Starting at $2,000/mo",
    priceNote: "3-month retainer · Ad spend not included",
    tagline: "I'm the owner and your personal account manager. Nothing slips through the cracks.",
    description:
      "Stacy personally manages your Facebook and Instagram ad campaigns from strategy to creative to optimization — using her No-Fluff Framework™ to design campaigns aligned with your specific goals, offer, and budget.",
    includes: [
      "Campaign strategy built around YOUR goals and budget",
      "Full ad setup — creative, copy, targeting, and structure",
      "Ongoing optimization so nothing slips through the cracks",
      "You're never just a number — Stacy is your account manager",
      "Regular updates so you always know what's happening",
    ],
    cta: "I Want to Partner With You →",
    ctaLink: "https://stacycovitz.com/stacy-sp-dc",
  },
  {
    tag: "One-Time",
    title: "Meta Ads Audit",
    theme: "navy",
    price: "One-time investment",
    priceNote: "Perfect before your next launch",
    tagline: "I've spent a lot of time in other people's ad accounts. Give me yours for an hour.",
    description:
      "Stacy audits your existing ad account, campaigns, and funnel — and gives you a clear breakdown of what to fix, what to keep, and what to stop wasting money on.",
    includes: [
      "Full review of your current ad account setup",
      "Pixel and tracking verification",
      "Campaign-by-campaign breakdown",
      "Prioritized fix list — what to tackle first",
      "Strategy recommendations for your next campaign",
    ],
    cta: "Book an Audit →",
    ctaLink: "https://stacycovitz.com/stacy-sp-dc",
  },
  {
    tag: "Course",
    title: "ADvisory",
    theme: "purple",
    price: "Self-paced course",
    priceNote: "With Social Charlie · Coaches, course creators, service providers",
    tagline: "Run your own Facebook ads — with checklists Ad Managers drool over.",
    description:
      "Tired of outdated YouTube videos and Facebook group advice from people who don't even know what a Pixel is? ADvisory is a Facebook Ads training program built specifically for coaches, course creators, and service providers — with checklists, workbooks, spreadsheets, and strategies that actually work.",
    includes: [
      "Step-by-step Facebook Ads training",
      "Checklists, workbooks, and spreadsheets",
      "Strategies Ad Managers actually use",
      "Built for coaches, course creators, and service providers",
      "Take control of your ads without the guesswork",
    ],
    cta: "Get ADvisory →",
    ctaLink: "https://learn.stacycovitz.com/advisory",
  },
  {
    tag: "Only $17",
    title: "The Invisible Ad Funnel Playbook",
    theme: "red",
    price: "$17",
    priceNote: "One-time · Best $17 you'll spend on your business",
    tagline: "Be everywhere in the feed for $10/day in ad spend.",
    description:
      "Meta ads don't have to be expensive. With this strategy you'll be everywhere in the feed for just $10 per day in ad spend. Works for all types of businesses. And if you don't want to set it up yourself — Stacy can do it for you.",
    includes: [
      "The Invisible Ad Funnel strategy",
      "Works for all business types",
      "Designed for $10/day ad spend",
      "Done-for-you setup available after purchase",
      "Immediate download",
    ],
    cta: "Get the Playbook →",
    ctaLink: "https://learn.stacycovitz.com/order-page",
  },
];

const testimonials = [
  {
    summary: "Finally reached a follower goal she'd had for years.",
    quote: "She helped me reach a follower goal I've had for years...",
    name: "Rachelle L.",
    title: "Food and Travel Blogger",
    initial: "R",
    theme: "pink",
  },
  {
    summary: "Made it super simple — no overwhelm, just results.",
    quote: "She made it super simple...",
    name: "Lynn N.",
    title: "Content Creator",
    initial: "L",
    theme: "navy",
  },
  {
    summary: "The expert who gives you the real picture — not what Meta wants you to hear.",
    quote:
      "I am so thankful for an expert — NOT paid by Meta — who can give me the real picture of how my social media brand-building and marketing efforts can best be optimized...",
    name: "Verified Client",
    title: "Online Business Owner",
    initial: "V",
    theme: "purple",
  },
  {
    summary: "Stacy found the problem in 20 minutes that I'd been trying to fix for 3 months.",
    quote:
      "I'd been burning money on ads that weren't converting and had no idea why. Stacy audited my account and immediately spotted what was wrong. I wish I'd called her sooner.",
    name: "Client Name",
    title: "Course Creator",
    initial: "C",
    theme: "pink",
  },
];

const faqs = [
  {
    q: "Do you guarantee results?",
    a: "It wouldn't be right to guarantee results — there are too many factors outside anyone's control (world events, Meta bugs, the economy, seasonal shifts). What Stacy guarantees is her best work, full attention, and a strategy built specifically for your business. Be skeptical of anyone who promises guaranteed results.",
  },
  {
    q: "How much do I need to spend on ads?",
    a: "After your strategy call, Stacy will give a specific recommendation based on your goals, offer, and timeline. As a general rule: if you're not in a position to spend at least $500/month on ad spend, we'll talk about other ways to help you first.",
  },
  {
    q: "How soon will I see results?",
    a: "You'll start getting data the moment your ads go live. But give yourself 90 days — that's the realistic window to launch, test, optimize, and dial in all the pieces of your ads and funnel.",
  },
  {
    q: "Who will actually be working on my ads?",
    a: "Stacy. Only Stacy. No outsourcing, no junior account managers, no one else touching your campaigns. That's what White Glove means.",
  },
  {
    q: "What if I have no idea what kind of ads will work for me?",
    a: "That's exactly why you book a call! Stacy will look at your offers, your assets, your budget, and your goals — then build a strategy she recommends. You don't need to come with answers. Just come with questions.",
  },
  {
    q: "What's the deal with the Pixel?",
    a: "Install it. Yesterday. 😂 Seriously — if your Meta Pixel isn't installed and firing correctly on your website and landing pages, you're running ads completely blind. Stacy checks this first with every client.",
  },
];

function Nav() {
  const [logoHidden, setLogoHidden] = useState(false);

  return (
    <nav className="stacy-nav">
      <div className="stacy-nav__inner">
        <div className="stacy-nav__brand">
          <img
            className={`stacy-nav__logo ${logoHidden ? "stacy-hide" : ""}`}
            src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/gLIshVcZOgHjCIdfGkBr/media/65f49c2e4fc78ca03cb0bec8.png"
            alt="Stacy Covitz"
            onError={() => setLogoHidden(true)}
          />
          <span className="stacy-nav__title">Stacy Covitz</span>
        </div>
        <div className="stacy-nav__actions">
          <div className="stacy-nav__socials">
            {[
              { href: "https://facebook.com/stacyandco", label: "FB" },
              { href: "https://instagram.com/stacyacovitz", label: "IG" },
              { href: "https://www.youtube.com/channel/UCLNuurVVVIxNMjquP0Uw_LQ", label: "YT" },
              { href: "https://www.linkedin.com/in/stacycovitz/", label: "LI" },
            ].map((s) => (
              <a
                key={s.label}
                className="stacy-nav__social-link"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.label}
              </a>
            ))}
          </div>
          <a
            className="stacy-nav__cta"
            href="https://stacycovitz.com/stacy-sp-dc"
            target="_blank"
            rel="noopener noreferrer"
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
    <section className="stacy-hero">
      <div className="stacy-hero__inner">
        <div className="stacy-hero__badge">Meta Ads Strategy + White Glove Management</div>
        <h1 className="stacy-heading stacy-heading--hero">
          Does it feel like you&apos;re shouting your message into the void?
          <br />
          <span className="stacy-heading--hero-accent">You&apos;re not alone. I get it.</span>
        </h1>
        <p className="stacy-body stacy-body--hero-lead">
          I&apos;ll get straight to the point — if your Meta ads aren&apos;t working, something is off. And you
          deserve someone who&apos;ll actually get in your account, find it, and fix it.
        </p>
        <p className="stacy-body stacy-body--hero-sub">
          White glove Meta ads management. From start to finish. Nothing slips through the cracks. My gift to
          you? Finally knowing what&apos;s actually going on with your ads. 🎁
        </p>
        <div className="stacy-hero__actions">
          <a
            className="stacy-btn stacy-btn--primary"
            href="https://stacycovitz.com/stacy-sp-dc"
            target="_blank"
            rel="noopener noreferrer"
          >
            I Want To Partner With You →
          </a>
          <a className="stacy-btn stacy-btn--secondary" href="#offers">
            See All Services
          </a>
        </div>
        <div className="stacy-hero__proof">
          {["Coaches + Course Creators", "Bloggers + Content Creators", "Online Service Providers"].map(
            (t) => (
              <span key={t} className="stacy-hero__proof-item">
                ✓ {t}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function VideoTestimonial() {
  return (
    <section className="stacy-video">
      <div className="stacy-container stacy-container--narrow">
        <p className="stacy-eyebrow">But don&apos;t just take my word for it...</p>
        <h2 className="stacy-heading stacy-heading--video">
          Watch what <em>Dr. Tarryn MacCarthy</em> has to say...
        </h2>
        <div className="stacy-video__frame">
          <video
            className="stacy-video__player"
            controls
            poster="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/gLIshVcZOgHjCIdfGkBr/media/661046b2039f6d31a1a1d4e8.webp"
          >
            <source
              src="https://storage.googleapis.com/msgsndr/gLIshVcZOgHjCIdfGkBr/media/6847624447cd63d45fb6145f.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="stacy-video__attribution">
          <div className="stacy-video__avatar">T</div>
          <div>
            <p className="stacy-video__name">Dr. Tarryn MacCarthy</p>
            <p className="stacy-video__role">Verified Client</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PainPoints() {
  return (
    <section className="stacy-pain">
      <div className="stacy-container">
        <div className="stacy-section-header">
          <p className="stacy-eyebrow">You&apos;re in the right place if...</p>
          <h2 className="stacy-heading stacy-heading--section">It&apos;s crowded out there in digital land.</h2>
          <p className="stacy-body stacy-body--muted stacy-body--section-intro">
            I&apos;ve spent a lot of time in other people&apos;s ad accounts. And it doesn&apos;t take long to find
            the simple things that are quietly costing you.
          </p>
        </div>
        <div className="stacy-pain__grid">
          {painPoints.map((p) => (
            <div key={p.headline} className="stacy-pain__card">
              <div className="stacy-pain__emoji">{p.emoji}</div>
              <h3 className="stacy-pain__title">{p.headline}</h3>
              <p className="stacy-pain__text">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CredibilityBridge() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section className="stacy-cred">
      <div className="stacy-cred__grid">
        <div className="stacy-cred__photo-wrap">
          <div className={`stacy-cred__photo ${photoFailed ? "stacy-cred__photo--fallback" : ""}`}>
            {!photoFailed && (
              <img
                src="https://socialgenx.com/wp-content/uploads/2023/11/stacy-during-masterclass.png"
                alt="Stacy Covitz"
                onError={() => setPhotoFailed(true)}
              />
            )}
            {photoFailed && <span className="stacy-cred__emoji">👩‍💻</span>}
          </div>
          <p className="stacy-cred__name">Stacy Covitz</p>
          <p className="stacy-cred__role">Meta Ad Strategist</p>
        </div>
        <div>
          <p className="stacy-eyebrow stacy-eyebrow--on-dark">Hi, I&apos;m Stacy</p>
          <h2 className="stacy-heading stacy-heading--cred">
            I&apos;m a one-person agency. I&apos;m the owner and your personal account manager.
          </h2>
          <p className="stacy-body stacy-body--on-pink">
            I&apos;m a proud Gen Xer who started her business in her 50s after staying home with kids for 20
            years. So no, I&apos;m not some social media guru who&apos;s got it all figured out. I&apos;m learning
            — just like you. What you <em>can</em> count on is someone who is constantly studying to keep up
            with the day-to-day changes.
          </p>
          <p className="stacy-body stacy-body--on-pink stacy-body--on-pink-last">
            I&apos;ll act like your nosey Aunt Frieda — getting deep into the details of your business, your
            offer, and your goals. Using my <strong>No-Fluff Framework™</strong>, I design a strategy built
            around what you actually need. And I&apos;ll keep my finger on the pulse of your campaigns and
            keep you updated on the progress along the way. Always.
          </p>
          <div className="stacy-cred__callouts">
            <div className="stacy-cred__callout">
              <p>🚫 I&apos;m not a Bro Marketer. The tactics and the vibe are a nope from me.</p>
            </div>
            <div className="stacy-cred__callout">
              <p>🛡️ NOT paid by Meta. Not incentivized to upsell you on spend. Just results.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Offers() {
  return (
    <section id="offers" className="stacy-offers">
      <div className="stacy-container">
        <div className="stacy-section-header">
          <p className="stacy-eyebrow">My Customized Services</p>
          <h2 className="stacy-heading stacy-heading--section stacy-heading--section-tight">
            Every option. One place. Your call.
          </h2>
        </div>
        <div className="stacy-offers__grid">
          {offers.map((offer) => (
            <div key={offer.title} className={`stacy-offer stacy-offer--${offer.theme}`}>
              <span className="stacy-offer__tag">{offer.tag}</span>
              <h3 className="stacy-offer__title">{offer.title}</h3>
              <p className="stacy-offer__tagline">{offer.tagline}</p>
              <p className="stacy-offer__description">{offer.description}</p>
              <ul className="stacy-offer__list">
                {offer.includes.map((item) => (
                  <li key={item} className="stacy-offer__list-item">
                    <span className="stacy-offer__check">✓</span>
                    <span className="stacy-offer__list-text">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="stacy-offer__footer">
                <p className="stacy-offer__price">{offer.price}</p>
                <p className="stacy-offer__price-note">{offer.priceNote}</p>
                <a
                  className="stacy-offer__cta"
                  href={offer.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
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
    <section className="stacy-testimonials">
      <div className="stacy-container">
        <div className="stacy-section-header">
          <p className="stacy-eyebrow">Kind Words From Happy Clients</p>
          <h2 className="stacy-heading stacy-heading--section stacy-testimonials__heading">
            Don&apos;t just take my word for it.
          </h2>
        </div>
        <div className="stacy-testimonials__grid">
          {testimonials.map((t) => (
            <div key={t.name} className={`stacy-testimonial-card stacy-testimonial-card--${t.theme}`}>
              <p className="stacy-testimonial-card__summary">&quot;{t.summary}&quot;</p>
              <p className="stacy-testimonial-card__quote">&quot;{t.quote}&quot;</p>
              <div className="stacy-testimonial-card__author">
                <div className="stacy-testimonial-card__initial">{t.initial}</div>
                <div>
                  <p className="stacy-testimonial-card__name">{t.name}</p>
                  <p className="stacy-testimonial-card__title">{t.title}</p>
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
    <section className="stacy-faq">
      <div className="stacy-container stacy-container--faq">
        <div className="stacy-section-header stacy-section-header--faq">
          <p className="stacy-eyebrow">FAQ</p>
          <h2 className="stacy-heading stacy-heading--section">Have questions? I have answers.</h2>
        </div>
        <div className="stacy-faq__list">
          {faqs.map((faq, i) => (
            <div key={faq.q} className={`stacy-faq__item ${open === i ? "stacy-faq__item--open" : ""}`}>
              <button
                type="button"
                className="stacy-faq__trigger"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="stacy-faq__question">{faq.q}</span>
                <span className="stacy-faq__toggle">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && <div className="stacy-body stacy-body--faq-answer">{faq.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="stacy-final-cta">
      <div className="stacy-final-cta__inner">
        <h2 className="stacy-heading stacy-heading--cta">
          Here&apos;s to finally knowing what&apos;s going on with your ads.
        </h2>
        <p className="stacy-body stacy-body--cta">
          I&apos;ll get straight to the point — let&apos;s get on a call, look at what you&apos;ve got, and
          figure out the fastest path to ads that actually work for your business.
        </p>
        <p className="stacy-body stacy-body--cta-sub">
          No fluff. No pressure. Just a real conversation about your goals and whether we&apos;re a fit. XO 🎁
        </p>
        <a
          className="stacy-final-cta__btn"
          href="https://stacycovitz.com/stacy-sp-dc"
          target="_blank"
          rel="noopener noreferrer"
        >
          Strategy? Holy Cow Yes! 🎉
        </a>
        <p className="stacy-final-cta__note">Click to schedule your strategy call</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="stacy-footer">
      <div className="stacy-footer__inner">
        <p className="stacy-footer__copy">
          © {new Date().getFullYear()} Stacy Covitz · Meta Ad Strategist
        </p>
        <div className="stacy-footer__links">
          {[
            { href: "https://facebook.com/stacyandco", label: "Facebook" },
            { href: "https://instagram.com/stacyacovitz", label: "Instagram" },
            { href: "https://www.youtube.com/channel/UCLNuurVVVIxNMjquP0Uw_LQ", label: "YouTube" },
            { href: "https://www.linkedin.com/in/stacycovitz/", label: "LinkedIn" },
            { href: "https://socialgenx.com", label: "SocialGenX" },
          ].map((s) => (
            <a key={s.label} className="stacy-footer__link" href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
          <a
            className="stacy-footer__badge"
            href="https://arshtechguru.square.site"
            target="_blank"
            rel="noopener noreferrer"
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
    <div className="stacy-page">
      <Nav />
      <Hero />
      <VideoTestimonial />
      <PainPoints />
      <Testimonials />
      <CredibilityBridge />
      <section className="stacy-community">
        <div className="stacy-community__inner">
          <p className="stacy-community__text">
            🎉 Join the free <strong>Social-Palooza</strong> community on Facebook
          </p>
          <a
            className="stacy-community__cta"
            href="https://www.facebook.com/groups/social-palooza"
            target="_blank"
            rel="noopener noreferrer"
          >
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
