/**
 * DEMO PAGE v2 — Built by Arsh Agarwal · Tech Concierge
 * Client: Katharine Cannings — Bilingual Roadmap
 * Design: Two Fish-inspired — scroll animations, ghost/stacked text, bold display type,
 *         numbered sequences, dramatic sections — softened to Katharine's warm organic palette
 */

import { useState, useEffect, useRef } from "react";
import "./BilingualRoadmap_v2.css";

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

function Reveal({ children, delay = 0, dir = "up", className = "" }) {
  const [ref, vis] = useInView();
  const delayAttr =
    delay > 0 ? { "data-delay": String(delay) } : undefined;
  return (
    <div
      ref={ref}
      className={[
        "bilingual-v2-reveal",
        `bilingual-v2-reveal--${dir}`,
        vis ? "bilingual-v2-reveal--visible" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...delayAttr}
    >
      {children}
    </div>
  );
}

function GhostText({ text, tone = "sage" }) {
  return (
    <span className={`bilingual-v2-ghost-text bilingual-v2-ghost-text--${tone}`}>
      <span className="bilingual-v2-ghost-text__shadow" aria-hidden="true">
        {text}
      </span>
      <span className="bilingual-v2-ghost-text__front">{text}</span>
    </span>
  );
}

function SectionLabel({ n, text }) {
  return (
    <div className="bilingual-v2-section-label">
      {n && <span className="bilingual-v2-section-label__num">{n}</span>}
      {n && <div className="bilingual-v2-section-label__rule" />}
      <span className="bilingual-v2-section-label__text">{text}</span>
    </div>
  );
}

const painPoints = [
  { n: "01", icon: "🗺️", h: "Not knowing where to start.", b: "With so many theories and approaches, it's easy to feel paralysed by the choices. What's the right method? What if you get it wrong?" },
  { n: "02", icon: "⏰", h: "There never seems to be enough time.", b: "Between work, school, and keeping everyone fed, carving out time for language practice feels impossible." },
  { n: "03", icon: "😕", h: "Progress feels inconsistent.", b: "Some days your child responds beautifully. Other days they refuse. It's hard to know if you're doing it right." },
  { n: "04", icon: "🏝️", h: "Feeling isolated and unsupported.", b: "Your friends and family may not understand why you're 'making things harder.' You're navigating this largely on your own." },
  { n: "05", icon: "💬", h: "Communication breakdowns.", b: "When different family members use different languages, misunderstandings happen. Cultural confusion can creep in too." },
  { n: "06", icon: "❓", h: "Not knowing if it's working.", b: "Without clear milestones or a personalised plan, it's difficult to know whether your child is on track." },
];

const services = [
  { id: "coaching", n: "01", tag: "1:1 Support", title: "The Bilingual Roadmap Coaching Programme", tagline: "Your personalised, made-to-measure language plan.", body: "Imagine having a clear roadmap that breaks down the complexity of bilingualism into manageable steps. Personalised coaching, a detailed dossier, and ongoing support — so you feel confident, clear, and consistent.", items: ["Video coaching calls every two weeks", "Detailed family language dossier", "Quizzes, resources, and templates", "Ongoing email support", "Bonus follow-up sessions at 3 & 6 months"], cta: "Find Out More →", link: "https://bilingualroadmap.systeme.io/coaching", accent: "sage" },
  { id: "online-course", n: "02", tag: "Online Course", title: "Create Your Bilingual Roadmap", tagline: "9 steps to your family's personalised language strategy.", body: "An empowering online course for bilingual families with young children. Video lessons and downloadable resources walk you through every step — addressing inconsistent progress, limited time, and varying proficiencies.", items: ["9-step personalised family language plan", "Video lessons + downloadable resources", "Works for all language combinations", "BONUS: 45-minute personal video consultation"], cta: "See More →", link: "https://bilingualroadmap.systeme.io/bilingual-roadmap-course", accent: "coral" },
  { id: "books", n: "03", tag: "Books", title: "Books for Your Bilingual Journey", tagline: "Practical guides written from 20+ years of real experience.", body: "Whether you're navigating the toddler years or looking for a comprehensive family strategy, Katharine's books offer step-by-step guidance grounded in real-world experience and scientific research.", items: ["Fluent Families: A Roadmap to Your Bilingual Home", "Toddler Talk Times Two: The Essential Guide", "Packed with games, activities, and actionable tips", "Available on Amazon and direct"], cta: "Browse Books →", link: "https://amzn.eu/d/4iWkUWl", accent: "tan" },
];

const testimonials = [
  { q: "Before connecting with Katharine, our family's bilingualism felt like an uphill battle. We were trying to fit in two languages equally at home and it left us feeling overwhelmed and unsure if we were doing it right. But with Katharine's coaching, everything changed. Now our children are flourishing and I feel like an expert bilingual mum.", n: "Simone G.", t: "Coaching client", i: "S" },
  { q: "We went away from our first session feeling so empowered and hopeful. The homework and follow up questions during our intro session were already so helpful. You understood perfectly our challenges and concerns.", n: "Sarah", t: "Coaching client", i: "S" },
  { q: "Before starting, we struggled with consistency, had no real plan for our daughter's bilingual future, and lacked clear, shared goals as a family. The program changed all of that. We're now more confident and aligned as a family in our bilingual journey.", n: "Christina & Miguel", t: "Coaching clients", i: "C" },
];

const freeResources = [
  { e: "📋", t: "Free Toddler Language Checklist", d: "Track your toddler's first words in one, two or three languages.", l: "http://subscribepage.io/i1QX5r" },
  { e: "🪣", t: "Free Bilingual Bucket List", d: "Set your bilingual goals and achieve your dreams together as a family.", l: "http://subscribepage.io/bilingualbucketlist" },
  { e: "🏫", t: "Starting Nursery in a New Language", d: "Practical tips for easing the transition and supporting language development at home.", l: "http://subscribepage.io/newlanguageatnursery" },
];

const blogPosts = [
  { t: "Raising a Bilingual Toddler: 5 Tips for Success", e: "An exciting journey filled with adorable mispronunciations, impressive language mixing, and the joy of watching your little one navigate the world in two languages.", l: "https://bilingualroadmap.com/bilingual-toddler-tips/", img: "https://bilingualroadmap.com/wp-content/uploads/2024/11/3.jpg" },
  { t: "What I Was Doing Wrong in My Bilingual Family", e: "I was overwhelmed by all the theories of bilingual parenting. Then it all clicked... This is the story of that moment.", l: "https://bilingualroadmap.com/what-i-was-doing-wrong-in-my-bilingual-family/", img: "https://bilingualroadmap.com/wp-content/uploads/2024/09/story-of-when-I-realised.webp" },
  { t: "The Power of a Bilingual Community", e: "It takes a village to raise a child. When bilingual, it can feel like you need two villages — one for each language. Here's how to find your people.", l: "https://bilingualroadmap.com/bilingual-community/", img: "https://bilingualroadmap.com/wp-content/uploads/2024/09/raise-a-child.webp" },
  { t: "The Unexpected Language Teachers: Pets and Bilingualism", e: "About four years ago, my family adopted a Spanish greyhound. What happened next surprised even me.", l: "https://bilingualroadmap.com/bilingual-pets/", img: "https://bilingualroadmap.com/wp-content/uploads/2024/09/bilingual-dog.webp" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav
      className={`bilingual-v2-nav${scrolled ? " bilingual-v2-nav--scrolled" : ""}`}
    >
      <a href="#home" className="bilingual-v2-nav__logo-link">
        {logoError ? (
          <span className="bilingual-v2-nav__logo-text">Bilingual Roadmap</span>
        ) : (
          <img
            src="http://bilingualroadmap.com/wp-content/uploads/2021/05/Master_Logo-03.jpg"
            alt="Bilingual Roadmap"
            className="bilingual-v2-nav__logo-img"
            onError={() => setLogoError(true)}
          />
        )}
      </a>
      <div className="bilingual-v2-nav__links">
        {["#home|Home", "#about|About"].map((item) => {
          const [href, label] = item.split("|");
          return (
            <a key={label} href={href} className="bilingual-v2-nav__link">
              {label}
            </a>
          );
        })}
        <div className="bilingual-v2-nav__services">
          <a
            href="#services"
            className="bilingual-v2-nav__link bilingual-v2-nav__services-trigger"
          >
            Services ▾
          </a>
          <div className="bilingual-v2-nav__dropdown">
            {["#books|📚 Books", "#online-course|💻 Online Course", "#coaching|🌿 Coaching"].map(
              (x) => {
                const [href, label] = x.split("|");
                return (
                  <a
                    key={label}
                    href={href}
                    className="bilingual-v2-nav__dropdown-link"
                  >
                    {label}
                  </a>
                );
              }
            )}
          </div>
        </div>
        {["#blog|Blog", "#contact|Contact"].map((item) => {
          const [href, label] = item.split("|");
          return (
            <a key={label} href={href} className="bilingual-v2-nav__link">
              {label}
            </a>
          );
        })}
        <a
          href="https://bilingualroadmap.systeme.io/coaching"
          target="_blank"
          rel="noopener noreferrer"
          className="bilingual-v2-nav__cta"
        >
          Work With Me
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="bilingual-v2-hero">
      <div className="bilingual-v2-hero__blob bilingual-v2-hero__blob--sage-lg" />
      <div className="bilingual-v2-hero__blob bilingual-v2-hero__blob--coral" />
      <div className="bilingual-v2-hero__blob bilingual-v2-hero__blob--sage-sm" />
      <div className="bilingual-v2-hero__letter" aria-hidden="true">
        B
      </div>

      <div className="bilingual-v2-hero__inner">
        <Reveal>
          <SectionLabel text="Bilingual Family Consultant · Author · Coach" />
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="bilingual-v2-hero__title">
            <GhostText text="Helping you" />
            <br />
            <span className="bilingual-v2-hero__title-accent">navigate</span>
            <br />
            <GhostText text="bilingual parenting" />
            <br />
            <span className="bilingual-v2-hero__title-outline">
              with confidence.
            </span>
          </h1>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="bilingual-v2-hero__lead">
            Imagine a world where your child effortlessly switches between languages, embracing diverse cultures with ease. My mission is to make this dream a reality for your family.
          </p>
        </Reveal>
        <Reveal delay={0.35}>
          <div className="bilingual-v2-hero__actions">
            <a href="#coaching" className="bilingual-v2-hero__btn bilingual-v2-hero__btn--primary">
              Discover How I Can Help
            </a>
            <a href="#about" className="bilingual-v2-hero__btn bilingual-v2-hero__btn--secondary">
              Meet Katharine ↓
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.45}>
          <div className="bilingual-v2-hero__stats">
            {[
              { v: "20+", l: "Years teaching" },
              { v: "200+", l: "TV episodes" },
              { v: "2", l: "Books published" },
            ].map((s, i) => (
              <div key={i}>
                <p className="bilingual-v2-hero__stat-value">{s.v}</p>
                <p className="bilingual-v2-hero__stat-label">{s.l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PainSection() {
  return (
    <section className="bilingual-v2-pain">
      <div className="bilingual-v2-pain__inner">
        <Reveal>
          <SectionLabel n="— 01" text="You're in the right place if..." />
          <h2 className="bilingual-v2-pain__title">
            <GhostText text="Nurture" tone="white" /> your child's bilingual future.
            <br />
            <span className="bilingual-v2-pain__title-accent">Starting today.</span>
          </h2>
        </Reveal>

        <div className="bilingual-v2-pain__grid">
          {painPoints.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="bilingual-v2-pain__card">
                <p className="bilingual-v2-pain__card-num">{p.n}</p>
                <h3 className="bilingual-v2-pain__card-title">{p.h}</h3>
                <p className="bilingual-v2-pain__card-body">{p.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialBand({ t }) {
  return (
    <section className="bilingual-v2-testimonial">
      <div className="bilingual-v2-testimonial__inner">
        <Reveal>
          <p className="bilingual-v2-testimonial__quote">"{t.q}"</p>
          <div className="bilingual-v2-testimonial__author">
            <div className="bilingual-v2-testimonial__avatar">{t.i}</div>
            <div className="bilingual-v2-testimonial__meta">
              <p className="bilingual-v2-testimonial__name">{t.n}</p>
              <p className="bilingual-v2-testimonial__role">{t.t}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AboutSection() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section id="about" className="bilingual-v2-about">
      <div className="bilingual-v2-about__letter" aria-hidden="true">
        K
      </div>

      <div className="bilingual-v2-about__inner">
        <Reveal dir="left">
          <div className="bilingual-v2-about__media">
            <div
              className={`bilingual-v2-about__photo-wrap${photoError ? " bilingual-v2-about__photo-wrap--error" : ""}`}
            >
              {!photoError && (
                <img
                  src="https://bilingualroadmap.com/wp-content/uploads/2024/08/3.png"
                  alt="Katharine Cannings"
                  className="bilingual-v2-about__photo"
                  onError={() => setPhotoError(true)}
                />
              )}
            </div>
            <div className="bilingual-v2-about__accent-line" />
            <div className="bilingual-v2-about__badge">
              <p className="bilingual-v2-about__badge-value">20+</p>
              <p className="bilingual-v2-about__badge-label">Years</p>
            </div>
          </div>
        </Reveal>

        <Reveal dir="right" delay={0.1}>
          <div>
            <SectionLabel n="— 02" text="About Katharine" />
            <h2 className="bilingual-v2-about__title">
              Welcome! I'm Katharine Cannings.
              <br />
              <span className="bilingual-v2-about__title-accent">
                Let's embark on this journey together.
              </span>
            </h2>
            <p className="bilingual-v2-about__text">
              I'm here to help you navigate the rewarding journey of raising bilingual children. With over 20 years of experience in education and as a mother of two bilingual teenagers, I understand the challenges and joys that come with nurturing multilingualism at home.
            </p>
            <p className="bilingual-v2-about__text bilingual-v2-about__text--spaced">
              From founding an English-speaking children's theatre in Spain to presenting a national children's TV show — and as a founding member of Bilingual Family, a worldwide organisation promoting bilingualism — I'm committed to giving you the tools and support to make multiple languages a natural part of your child's daily routine.
            </p>
            <div className="bilingual-v2-about__highlights">
              {[
                ["🎭", "Founded La Hora del Cuento — English children's theatre in Spain"],
                ["📺", "Presented 200+ episodes of national children's TV in English"],
                ["🌍", "Founding member of Bilingual Family (formerly PEaCH)"],
                ["📚", "Author of Fluent Families + Toddler Talk Times Two"],
              ].map(([icon, text], i) => (
                <div key={i} className="bilingual-v2-about__highlight">
                  <span className="bilingual-v2-about__highlight-icon">{icon}</span>
                  <p className="bilingual-v2-about__highlight-text">{text}</p>
                </div>
              ))}
            </div>
            <a
              href="https://bilingualroadmap.systeme.io/coaching"
              target="_blank"
              rel="noopener noreferrer"
              className="bilingual-v2-about__cta"
            >
              Tell Me More →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="bilingual-v2-services">
      <div className="bilingual-v2-services__inner">
        <Reveal>
          <SectionLabel n="— 03" text="Books, Course & Coaching" />
          <h2 className="bilingual-v2-services__title">
            Every family is
            <br />
            <span className="bilingual-v2-services__title-accent">beautifully unique.</span>
          </h2>
        </Reveal>
        <div className="bilingual-v2-services__list">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <div
                id={s.id}
                className={`bilingual-v2-service-card bilingual-v2-service-card--${s.accent}`}
              >
                <div>
                  <div className="bilingual-v2-service-card__header">
                    <span className="bilingual-v2-service-card__num">{s.n}</span>
                    <span className="bilingual-v2-service-card__tag">{s.tag}</span>
                  </div>
                  <h3 className="bilingual-v2-service-card__title">{s.title}</h3>
                  <p className="bilingual-v2-service-card__tagline">{s.tagline}</p>
                  <p className="bilingual-v2-service-card__body">{s.body}</p>
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bilingual-v2-service-card__cta"
                  >
                    {s.cta}
                  </a>
                </div>
                <div className="bilingual-v2-service-card__includes">
                  <p className="bilingual-v2-service-card__includes-label">What's included</p>
                  {s.items.map((item, j) => (
                    <div key={j} className="bilingual-v2-service-card__item">
                      <span className="bilingual-v2-service-card__item-mark">+</span>
                      <p className="bilingual-v2-service-card__item-text">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FreeResourcesSection() {
  return (
    <section className="bilingual-v2-resources">
      <div className="bilingual-v2-resources__inner">
        <Reveal>
          <SectionLabel n="— 04" text="Free Resources" />
          <h2 className="bilingual-v2-resources__title">
            Start your journey
            <br />
            <span className="bilingual-v2-resources__title-accent">with a free gift.</span>
          </h2>
        </Reveal>
        <div className="bilingual-v2-resources__grid">
          {freeResources.map((r, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <a
                href={r.l}
                target="_blank"
                rel="noopener noreferrer"
                className="bilingual-v2-resource-card__link"
              >
                <div className="bilingual-v2-resource-card">
                  <div className="bilingual-v2-resource-card__emoji">{r.e}</div>
                  <p className="bilingual-v2-resource-card__label">Free Download</p>
                  <h3 className="bilingual-v2-resource-card__title">{r.t}</h3>
                  <p className="bilingual-v2-resource-card__desc">{r.d}</p>
                  <p className="bilingual-v2-resource-card__action">Download Free →</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogCard({ post, delay }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Reveal delay={delay}>
      <a
        href={post.l}
        target="_blank"
        rel="noopener noreferrer"
        className="bilingual-v2-blog-card__link"
      >
        <div className="bilingual-v2-blog-card">
          <div
            className={`bilingual-v2-blog-card__media${imgError ? " bilingual-v2-blog-card__media--fallback" : ""}`}
          >
            {!imgError && (
              <img
                src={post.img}
                alt={post.t}
                className="bilingual-v2-blog-card__img"
                onError={() => setImgError(true)}
              />
            )}
          </div>
          <div className="bilingual-v2-blog-card__body">
            <p className="bilingual-v2-blog-card__category">Bilingual Family</p>
            <h3 className="bilingual-v2-blog-card__title">{post.t}</h3>
            <p className="bilingual-v2-blog-card__excerpt">{post.e}</p>
            <p className="bilingual-v2-blog-card__action">Read More →</p>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

function BlogSection() {
  return (
    <section id="blog" className="bilingual-v2-blog">
      <div className="bilingual-v2-blog__inner">
        <Reveal>
          <SectionLabel n="— 05" text="News & Articles" />
          <h2 className="bilingual-v2-blog__title">
            Stories from the
            <br />
            <span className="bilingual-v2-blog__title-accent">bilingual journey.</span>
          </h2>
        </Reveal>
        <div className="bilingual-v2-blog__grid">
          {blogPosts.map((p, i) => (
            <BlogCard key={i} post={p} delay={i * 0.07} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [email, setEmail] = useState("");

  return (
    <section id="contact" className="bilingual-v2-contact">
      <div className="bilingual-v2-contact__blob" />
      <div className="bilingual-v2-contact__inner">
        <Reveal>
          <SectionLabel n="— 06" text="Let's Talk" />
          <h2 className="bilingual-v2-contact__title">
            Let's embark on
            <br />
            <span className="bilingual-v2-contact__title-accent">this journey together.</span>
          </h2>
          <p className="bilingual-v2-contact__lead">
            Sign up to receive free resources, tips and news for parents in bilingual families. Practical support for your journey — straight to your inbox.
          </p>
          <div className="bilingual-v2-contact__form">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="bilingual-v2-contact__input"
            />
            <button type="button" className="bilingual-v2-contact__submit">
              Sign Up Free
            </button>
          </div>
          <p className="bilingual-v2-contact__alt">
            Or:{" "}
            <a href="mailto:hello@bilingualroadmap.com" className="bilingual-v2-contact__email">
              hello@bilingualroadmap.com
            </a>
          </p>
          <div className="bilingual-v2-contact__socials">
            {[
              ["Facebook", "http://www.facebook.com/bilingualroadmap"],
              ["Instagram", "http://www.instagram.com/bilingualroadmap/"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="bilingual-v2-contact__social"
              >
                {label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bilingual-v2-footer">
      <div className="bilingual-v2-footer__inner">
        <div>
          <p className="bilingual-v2-footer__brand">Bilingual Roadmap</p>
          <p className="bilingual-v2-footer__tagline">Creating your bilingual home</p>
        </div>
        <div className="bilingual-v2-footer__links">
          {[
            ["Blog", "https://bilingualroadmap.com/blog/"],
            ["Privacy Policy", "https://bilingualroadmap.com/privacy-policy/"],
            ["Terms", "https://bilingualroadmap.com/terms-and-conditions/"],
            ["Contact", "mailto:hello@bilingualroadmap.com"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="bilingual-v2-footer__link"
            >
              {label}
            </a>
          ))}
        </div>
        <a
          href="https://arshtechguru.square.site"
          target="_blank"
          rel="noopener noreferrer"
          className="bilingual-v2-footer__credit"
        >
          ✦ Built by Arsh · Tech Concierge
        </a>
      </div>
    </footer>
  );
}

export default function BilingualRoadmap() {
  return (
    <div className="bilingual-v2-page">
      <Nav />
      <Hero />
      <PainSection />
      <TestimonialBand t={testimonials[0]} />
      <AboutSection />
      <ServicesSection />
      <TestimonialBand t={testimonials[1]} />
      <FreeResourcesSection />
      <BlogSection />
      <TestimonialBand t={testimonials[2]} />
      <ContactSection />
      <Footer />
    </div>
  );
}
