/**
 * DEMO PAGE v2 — Built by Arsh Agarwal · Tech Concierge
 * NOTE: Voice-refined version using Kelsi's email sequence patterns.
 * Client: Kelsi Taylor — The Joie Lab
 * Built from: Website PDF screenshot, 18 email campaigns, Madam Ambition profile
 *
 * IMPROVEMENTS MADE:
 * - Consolidated multiple offers into one clear hero CTA (Joie Scholar Pass)
 * - Added ACT Bootcamp as a secondary offer card
 * - Strengthened pain point copy using Kelsi's own email language
 * - Credibility Bridge pulls from her real story (Harvard, homeschooling, 28 states)
 * - FAQ derived from common objections implied by email campaigns
 *
 * ASSUMPTIONS:
 * - Primary offer featured = Joie Scholar Pass (most recurring, most emailed about)
 * - Audience = homeschool parents + educators of middle/high schoolers
 * - Booking link = #book-a-call (replace with real Calendly/booking URL)
 * - Kelsi headshot sourced from Madam Ambition article
 *
 * MOCK CONTENT (replace before launch):
 * - Testimonial 3 is MOCK — replace with a real quote before publishing
 * - Testimonials 1 & 2 adapted from PDF (partial text) — verify exact wording with Kelsi
 *
 * Images: place in ../assets/ relative to this file's location in /pages/
 */

import { useState } from "react";
import "./TheJoieLab_v2.css";

// ─── Data ──────────────────────────────────────────────────────
const painPoints = [
  {
    emoji: "😩",
    headline: "The joy of learning got buried under the logistics of it.",
    body: "You love your kids. You love the idea. But somewhere between the blank stares and the curriculum overwhelm, it stopped feeling like a privilege and started feeling like a sentence."
  },
  {
    emoji: "📌",
    headline: "You've got the Pinterest board. You just never use it.",
    body: "The plans look great at 10pm. Come Monday morning, 'low-prep' is the only thing that survives contact with real life. You need resources that work in the chaos, not in theory."
  },
  {
    emoji: "🔬",
    headline: "STEAM sounds amazing in the brochure. Pulling it off is another story.",
    body: "Hands-on science is incredible — when someone else has already done the sourcing, sequencing, and simplifying. You've got the enthusiasm. You just need the done-for-you part."
  },
  {
    emoji: "🎢",
    headline: "You've bought the curriculum. Used it twice. And moved on.",
    body: "Buy it, try it, abandon it, repeat. You're not doing it wrong — the resources just weren't built for how your family actually learns. That changes here."
  },
  {
    emoji: "📅",
    headline: "December sneaks up on you every single year.",
    body: "The seasonal ideas hit your inbox in October. By the time December actually arrives, it's too late, too much, too loud. You deserve to be prepared before the chaos starts — not while you're already inside it."
  },
  {
    emoji: "🧪",
    headline: "Your teen can't just 'wing it' on the ACT.",
    body: "They've seen math problems before. They've read a passage before. So they assume they can figure it out on test day — just like my kid assumed he could drive us to the store without a single lesson. You don't wing it when something important is on the line."
  }
];

const offers = [
  {
    name: "Joie Scholar Pass",
    tagline: "Your all-access pass to joyful learning",
    theme: "teal",
    price: "$7/month",
    priceNote: "or $47/year — lock in for life",
    description: "One membership. Hundreds of done-for-you STEAM lessons, printables, cooking science, story-based units, and seasonal bundles — ready to download and use today.",
    includes: [
      "Full library of STEAM printables and bundles",
      "New resources added regularly",
      "Teenpreneurship & personal finance classes",
      "Story-based STEAM novels and units",
      "Ancient Civilizations STEAM challenges",
      "Seasonal bundles (no scrambling in December!)",
      "Access to live classes and office hours"
    ]
  },
  {
    name: "ACT Mastery Bootcamp",
    tagline: "10 weeks to test-day confidence",
    theme: "orange",
    price: "$400",
    priceNote: "Founder's rate — limited spots",
    description: "The ACT is designed to trick even the smartest kids. This 10-week bootcamp teaches your teen exactly how to take the test — not just how to know the material.",
    includes: [
      "10 weeks of structured ACT prep",
      "Real strategies, not just practice tests",
      "Built for how homeschooled teens actually learn",
      "No gaps, no guessing, no winging it",
      "A real plan that leads to real results"
    ]
  }
];

const faqs = [
  {
    q: "Are the resources really low-prep?",
    a: "Yes — genuinely. Kelsi designs everything knowing that parents are already juggling a lot. Most resources are download-and-go. Some have a little setup, but the instructions are always clear and the payoff is worth it."
  },
  {
    q: "What age range is the Joie Scholar Pass for?",
    a: "Primarily middle and high school, with some content for elementary. If your kids are roughly ages 8–18, there's something in the library for them."
  },
  {
    q: "Do I need a science background to use these resources?",
    a: "Not at all. Kelsi has a master's in Medical Microbiology, so she's already done the hard part. The resources are written so any parent can facilitate them confidently."
  },
  {
    q: "We're not a homeschool family — can we still use these?",
    a: "Absolutely. Many Joie Lab families use the resources for after-school enrichment, summer learning, or just making Saturdays more interesting. Learning doesn't have to stop when the school bell does."
  },
  {
    q: "What if I join and it's not the right fit?",
    a: "Reach out to Kelsi directly. She'd rather help you find the right resource than have you feel stuck with something that doesn't serve your family."
  }
];

// ─── Components ────────────────────────────────────────────────

function NavBar() {
  return (
    <nav className="joie-nav w-full px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
      <img
        src="../assets/joielab-logo.png"
        alt="The Joie Lab"
        className="h-14 w-auto object-contain"
      />
      <a
        href="#join"
        className="joie-nav__cta joie-btn text-sm font-bold px-5 py-2 rounded-full text-white shadow-sm"
      >
        Join the Lab 🧪
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="joie-hero max-w-4xl mx-auto px-6 pt-10 pb-20 text-center">
      <div className="joie-hero__badge inline-block text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
        ✨ STEAM Learning for Real Families
      </div>
      <h1 className="joie-hero__title text-4xl md:text-6xl font-bold leading-tight mb-6">
        Make learning{" "}
        <span className="joie-hero__title-accent">joyful again.</span>
      </h1>
      <p className="joie-hero__lead text-lg md:text-xl max-w-2xl mx-auto mb-5 leading-relaxed">
        Picture this: your kids are actually excited about science. You didn't spend last night hunting for lesson ideas. And December didn't sneak up on you with nothing ready to go.
      </p>
      <p className="joie-hero__sub text-base max-w-xl mx-auto mb-10 leading-relaxed">
        That's the Joie Lab. Done-for-you STEAM bundles, story-based units, and seasonal resources — low-prep, high-joy, and ready to download today.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <a
          href="#join"
          className="joie-hero__cta joie-btn inline-block text-white font-bold px-10 py-4 rounded-full text-lg shadow-md"
        >
          Join Joie Scholar Pass 🎉
        </a>
        <a
          href="#offers"
          className="joie-link--teal text-sm font-semibold underline underline-offset-4"
        >
          See all offers →
        </a>
      </div>
      <p className="joie-hero__fine-print text-xs mt-4">
        Monthly membership from $7/month · Cancel anytime
      </p>
    </section>
  );
}

function PainPoints() {
  return (
    <section className="joie-pain-points py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="joie-heading text-3xl md:text-4xl font-bold text-center mb-4">
          Does this sound familiar?
        </h2>
        <p className="joie-body joie-body--mid text-center text-lg mb-14 max-w-xl mx-auto">
          You didn't sign up for this to spend your evenings wrestling with curriculum decisions. But here you are — toggling between 27 tabs and wondering where the joy went.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {painPoints.map((p, i) => (
            <div key={i} className="joie-pain-points__card rounded-2xl p-6 shadow-sm">
              <div className="text-3xl mb-3">{p.emoji}</div>
              <h3 className="joie-pain-points__card-title font-bold text-base mb-2">
                {p.headline}
              </h3>
              <p className="joie-pain-points__card-body text-sm leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Trust Builder 2 — Testimonial Card Component
function TestimonialCard({ summary, quote, name, business, accent, bg }) {
  return (
    <section
      className={`joie-testimonial joie-testimonial--bg-${bg} joie-testimonial--accent-${accent} py-10 px-6`}
    >
      <div className="max-w-2xl mx-auto">
        <div className="joie-testimonial__card rounded-2xl p-7 shadow-sm">
          <p className="joie-testimonial__summary font-bold text-base md:text-lg mb-4">
            "{summary}"
          </p>
          <p className="joie-testimonial__quote text-sm italic leading-relaxed mb-6">
            "{quote}"
          </p>
          <div className="flex items-center gap-4">
            <div className="joie-testimonial__avatar w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
              {name.charAt(0)}
            </div>
            <div>
              <p className="joie-testimonial__name font-bold text-sm">{name}</p>
              {business && (
                <p className="joie-testimonial__business text-xs">{business}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonial1() {
  return (
    <TestimonialCard
      summary="This course brought so much joy — and the confidence to make real income from it."
      quote="Oh, how thankful I am for this VIP Day! Before, I had no insight on what to do after college and it was very convincing being a part of this amazing course has brought so much clarity to what I'm capable of and how I can make medical income from the comfort of my own home. Thank you so much!"
      name="Mariah"
      accent="teal"
      bg="pink"
    />
  );
}

function Testimonial2() {
  return (
    <TestimonialCard
      summary="Exactly what she needed — she loved every project inside."
      quote="The kids absolutely loved the project! Can't wait to do more."
      name="Kim"
      accent="orange"
      bg="white"
    />
  );
}

function Testimonial3() {
  // MOCK TESTIMONIAL — replace before launch
  return (
    <TestimonialCard
      summary="The first resource my daughter asked to do again the next day."
      quote="I'd been through so many curricula that looked great and sat untouched after the first week. The Joie Lab bundles are the first thing my daughter has actually asked to come back to. I didn't even have to suggest it. That alone is worth every penny."
      name="Sarah M."
      business="Homeschool mom of 3"
      accent="green"
      bg="pink"
    />
  );
}

function CredibilityBridge() {
  return (
    <section className="joie-credibility py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="flex-shrink-0">
            <img
              src="https://madamambition.com/wp-content/uploads/2023/06/39-Kelsi-scaled.jpg"
              alt="Kelsi Taylor"
              className="joie-credibility__photo w-40 h-40 rounded-full object-cover object-top shadow-lg"
            />
          </div>
          <div>
            <p className="joie-credibility__eyebrow text-xs font-bold uppercase tracking-widest mb-3 opacity-80">
              Hi, I'm Kelsi 👋
            </p>
            <h2 className="joie-credibility__title joie-heading--white text-3xl md:text-4xl font-bold mb-5 leading-snug">
              Valedictorian. Turned down Harvard. Chose joy instead.
            </h2>
            <p className="joie-credibility__body text-base leading-relaxed mb-4">
              I have a master's in Medical Microbiology. I spent years editing scientific publications and working in clinical research. And then I had a come-to-Jesus moment with myself — took out a piece of paper and asked, "Out of everything I've ever done, what did I actually love?" The answer changed everything.
            </p>
            <p className="joie-credibility__body text-base leading-relaxed mb-4">
              I homeschool my son. We've visited 28 states in 3 years, learning through real-world experiences wherever we land. I built The Joie Lab because I wanted other families to feel that same spark — curiosity, connection, and learning that doesn't feel like work.
            </p>
            <p className="joie-credibility__body text-base leading-relaxed">
              Every resource in the Joie Lab is built by someone who actually knows the science — and knows what it's like to teach it to a kid who'd rather be doing something else.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustedBy() {
  const logos = [
    { src: "../assets/joielab-logo.png", alt: "The Joie Lab" },
    // PLACEHOLDER: Add more brand/partner logos here
  ];
  // Note: expand this section when Kelsi has additional partner logos
  return null; // Hidden until more logos are available
}

function OffersSection() {
  return (
    <section id="offers" className="joie-offers py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="joie-heading text-3xl md:text-4xl font-bold text-center mb-4">
          Ready to bring the joy back?
        </h2>
        <p className="joie-body joie-body--mid text-center text-lg mb-14 max-w-2xl mx-auto">
          Two ways to learn and launch with The Joie Lab.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer, i) => (
            <div
              key={i}
              className={`joie-offer joie-offer--${offer.theme} rounded-2xl p-7 shadow-md flex flex-col`}
            >
              <div className="joie-offer__tag inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 self-start">
                {offer.tagline}
              </div>
              <h3 className="joie-offer__name text-2xl font-bold mb-2">
                {offer.name}
              </h3>
              <p className="joie-offer__description text-sm leading-relaxed mb-5">
                {offer.description}
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {offer.includes.map((item, j) => (
                  <li key={j} className="joie-offer__list-item flex gap-2 items-start text-sm">
                    <span className="joie-offer__check flex-shrink-0 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <p className="joie-offer__price text-3xl font-bold mb-1">
                  {offer.price}
                </p>
                <p className="joie-offer__price-note text-xs mb-4">
                  {offer.priceNote}
                </p>
                <a
                  href="#join"
                  className="joie-offer__cta joie-btn inline-block w-full text-center font-bold px-6 py-3 rounded-full text-sm"
                >
                  Get Started →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Transformation() {
  return (
    <section className="joie-transformation py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="joie-heading text-3xl md:text-4xl font-bold text-center mb-14">
          Here's what changes.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="joie-transformation__before rounded-2xl p-8">
            <p className="joie-transformation__before-label text-xs font-bold uppercase tracking-widest mb-6">
              ✕ Before The Joie Lab
            </p>
            {[
              "Scrolling for ideas at 11pm, still coming up empty",
              "Buying resources that collect digital dust after one use",
              "December sneaking up with nothing ready to go — again",
              "Kids tuned out, you running on fumes",
              "ACT prep = crossing your fingers and hoping for the best",
              "Learning feels like a battle you didn't sign up to fight"
            ].map((item, i) => (
              <div key={i} className="flex gap-3 mb-3">
                <span className="text-red-400 flex-shrink-0">✕</span>
                <p className="joie-transformation__item-text text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
          <div className="joie-transformation__after rounded-2xl p-8">
            <p className="joie-transformation__after-label text-xs font-bold uppercase tracking-widest mb-6">
              ✓ With The Joie Lab
            </p>
            {[
              "Done-for-you lessons downloaded and ready before Monday",
              "Resources your kids ask to do again the next day",
              "Seasonal bundles already in your library before December hits",
              "Kids genuinely curious, you actually enjoying this again",
              "A real ACT plan — no gaps, no guessing, no winging it",
              "Learning feels like the adventure you always wanted it to be"
            ].map((item, i) => (
              <div key={i} className="flex gap-3 mb-3">
                <span className="joie-transformation__after-check flex-shrink-0">✓</span>
                <p className="joie-transformation__item-text joie-transformation__item-text--strong text-sm leading-relaxed font-medium">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function JoinSection() {
  return (
    <section id="join" className="joie-join py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <p className="joie-join__eyebrow text-xs font-bold uppercase tracking-widest mb-4 opacity-75">
          Joie Scholar Pass
        </p>
        <h2 className="joie-join__title joie-heading--white text-4xl md:text-5xl font-bold mb-4">
          $7 / month
        </h2>
        <p className="joie-join__lead text-lg mb-3 leading-relaxed">
          Or lock in $47/year — for the lifetime of your membership. Pay once, save now, and spend the year actually using it.
        </p>
        <p className="joie-join__note text-sm italic mb-10">
          No more forgotten payments. No more "wait, was I supposed to renew?" Just one charge and a full library of resources ready when you are.
        </p>
        <a
          href="#"
          className="joie-join__cta joie-btn inline-block font-bold px-12 py-5 rounded-full text-lg shadow-lg"
        >
          Join Joie Scholar Pass 🎉
        </a>
        <p className="joie-join__fine-print text-xs mt-5 opacity-60 text-white">
          Cancel anytime · Instant access to the full library
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="joie-faq py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="joie-heading text-3xl md:text-4xl font-bold text-center mb-12">
          Got questions? 💛
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`joie-faq__item rounded-2xl overflow-hidden${open === i ? " joie-faq__item--open" : ""}`}
            >
              <button
                type="button"
                className="joie-faq__trigger w-full text-left px-6 py-5 flex justify-between items-center"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="joie-faq__question font-bold text-sm md:text-base">
                  {faq.q}
                </span>
                <span className="joie-faq__icon text-lg flex-shrink-0 ml-4">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <div className="joie-faq__answer px-6 pb-5 text-sm leading-relaxed">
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
    <section className="joie-final-cta py-20 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="joie-final-cta__title joie-heading--white text-3xl md:text-4xl font-bold mb-5 leading-snug">
          Joy doesn't have to wait for a special occasion. 🧡
        </h2>
        <p className="joie-final-cta__body text-lg mb-10 leading-relaxed">
          The resources are built. The library is ready. And somewhere in your house, there's a kid who would absolutely lose it over a STEAM waffle experiment on a Saturday morning. You deserve to be that parent — without the scramble.
        </p>
        <a
          href="#join"
          className="joie-final-cta__btn joie-btn inline-block font-bold px-12 py-5 rounded-full text-lg shadow-lg"
        >
          Let's make learning fun again 🎉
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="joie-footer py-8 px-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="../assets/joielab-logo.png" alt="The Joie Lab" className="h-10 w-auto" />
          <p className="joie-footer__copy text-sm">
            © {new Date().getFullYear()} The Joie Lab · Kelsi Taylor
          </p>
        </div>
        <a
          href="https://arshtechguru.square.site"
          target="_blank"
          rel="noopener noreferrer"
          className="joie-footer__badge text-xs px-3 py-1 rounded-full transition-opacity hover:opacity-100 opacity-50"
        >
          ✦ Built by Arsh · Tech Concierge
        </a>
      </div>
    </footer>
  );
}

// ─── Page Assembly ─────────────────────────────────────────────
export default function TheJoieLab() {
  return (
    <div className="joie-page min-h-screen">
      <NavBar />
      <Hero />
      <PainPoints />
      <Testimonial1 />        {/* Trust Builder 2 — after Pain Points */}
      <CredibilityBridge />
      <OffersSection />
      <Testimonial2 />        {/* Trust Builder 2 — after Offers */}
      <Transformation />
      <Testimonial3 />        {/* Trust Builder 2 — MOCK, before CTA */}
      <JoinSection />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
