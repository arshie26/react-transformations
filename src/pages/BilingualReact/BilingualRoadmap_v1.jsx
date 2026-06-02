/**
 * DEMO PAGE v1 — Built by Arsh Agarwal · Tech Concierge
 * Client: Katharine Cannings — Bilingual Roadmap
 * Built from: bilingualroadmap.com (homepage, about, blog, 2 blog posts)
 *
 * VOICE PROFILE:
 * Opening: warm, inviting, "imagine a world where..." / "have you ever wondered..."
 * Tone: encouraging, hopeful, never overwhelming. "Don't worry — it's more manageable than you think!"
 * Vocabulary: journey, adventure, roadmap, navigate, empower, unique, personalised, unlock
 * Humor: light & relatable — "adorable mispronunciations", "two villages"
 * Audience: parents spoken to with warmth and expertise
 * What to avoid: clinical, cold, academic, overwhelming
 *
 * BRAND COLORS: sage green, salmon/coral, warm cream, dusty rose, muted olive
 * FONTS: Playfair Display (headings), Lato (body)
 *
 * IMPROVEMENTS:
 * - Consolidated scattered sections into clear single-page navigation
 * - All 5 nav items (Home, Blog, About, Services, Contact) brought into page sections
 * - Added scroll animations (IntersectionObserver) for organic reveal
 * - Trust builders scattered (Simone, Sarah, Christina/Miguel testimonials)
 * - Footer with email signup
 *
 * Images: place in ../assets/ relative to /pages/
 */

import { useState, useEffect, useRef } from "react";
import "./BilingualRoadmap_v1.css";

// ─── Scroll animation hook ─────────────────────────────────────
function useInView(threshold = 0.12) {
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

function Reveal({ children, delay, direction = "up" }) {
  const [ref, visible] = useInView();
  const directionClass =
    direction === "up"
      ? ""
      : `bilingual-reveal--${direction}`;
  const delayAttr =
    delay !== undefined && delay !== 0
      ? { "data-delay": String(delay) }
      : {};
  const className = [
    "bilingual-reveal",
    directionClass,
    visible ? "bilingual-reveal--visible" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={className} {...delayAttr}>
      {children}
    </div>
  );
}

function LeafDivider() {
  return (
    <div className="bilingual-divider">
      <div className="bilingual-divider__line" />
      <span className="bilingual-divider__icon">✦</span>
      <div className="bilingual-divider__line" />
    </div>
  );
}

// ─── Data ──────────────────────────────────────────────────────
const painPoints = [
  { emoji: "🗺️", headline: "You don't know where to start.", body: "With so many theories and approaches to bilingual parenting, it's easy to feel paralysed by the choices. What's the right method? What if you get it wrong?" },
  { emoji: "⏰", headline: "There never seems to be enough time.", body: "Between work, school, activities, and just keeping everyone fed, carving out dedicated time for language practice feels impossible." },
  { emoji: "😕", headline: "Progress feels inconsistent.", body: "Some days your child responds beautifully in both languages. Other days they refuse to use the second language at all. It's hard to know if you're doing it right." },
  { emoji: "🏝️", headline: "You feel isolated and unsupported.", body: "Your friends and family may not understand why you're 'making things harder'. You're navigating this journey largely on your own." },
  { emoji: "💬", headline: "Communication breakdowns cause frustration.", body: "When different family members use different languages, misunderstandings happen. Cultural confusion can creep in too — and it's exhausting." },
  { emoji: "❓", headline: "You're not sure if it's working.", body: "Without clear milestones or a personalised plan, it's difficult to know whether your child is on track or whether your approach needs to change." },
];

const services = [
  {
    id: "coaching",
    tag: "1:1 Support",
    title: "The Bilingual Roadmap Coaching Programme",
    tagline: "A personalised, made-to-measure language plan for your unique family.",
    body: "Imagine having a clear roadmap that breaks down the complexity of bilingualism into manageable steps. This personalised coaching programme gives you the confidence, clarity, and consistency to create a harmonious bilingual home.",
    includes: [
      "Video coaching calls every two weeks",
      "Detailed dossier — your family's personalised language plan",
      "Downloadable quizzes, resources, and templates",
      "Tailored guidance and ongoing email support",
      "Bonus follow-up sessions at 3 and 6 months",
    ],
    cta: "Find Out More →",
    link: "https://bilingualroadmap.systeme.io/coaching",
    theme: "sage",
  },
  {
    id: "online-course",
    tag: "Online Course",
    title: "Create Your Bilingual Roadmap",
    tagline: "A 9-step plan to build your family's personalised language strategy.",
    body: "An empowering online course for bilingual families with young children. Video lessons and downloadable resources walk you through every step — from inconsistent progress to a clear, manageable plan.",
    includes: [
      "9-step personalised family language plan",
      "Video lessons with downloadable resources",
      "Addresses inconsistent progress and limited time",
      "Works for all language combinations",
      "BONUS: 45-minute personal video consultation",
    ],
    cta: "See More →",
    link: "https://bilingualroadmap.systeme.io/bilingual-roadmap-course",
    theme: "coral",
  },
  {
    id: "books",
    tag: "Books",
    title: "Books for Your Bilingual Journey",
    tagline: "Practical guides written by a bilingual expert and mother.",
    body: "Whether you're navigating the toddler years or looking for a comprehensive family strategy, Katharine's books offer step-by-step guidance grounded in 20+ years of real-world experience.",
    includes: [
      "Fluent Families: A Roadmap to Your Bilingual Home",
      "Toddler Talk Times Two: The Essential Guide",
      "Packed with games, activities, and actionable tips",
      "Step-by-step guidance for each language stage",
      "Available on Amazon and direct",
    ],
    cta: "Browse Books →",
    link: "https://amzn.eu/d/4iWkUWl",
    theme: "books",
  },
];

const freeResources = [
  { title: "Free Toddler Language Checklist", desc: "Track your toddler's bilingual journey with a checklist of their first words in one, two or three languages.", link: "http://subscribepage.io/i1QX5r", emoji: "📋" },
  { title: "Free Bilingual Bucket List", desc: "Guided questions for all the family to help you set your bilingual goals and achieve your dreams.", link: "http://subscribepage.io/bilingualbucketlist", emoji: "🪣" },
  { title: "First Steps: Starting Nursery in a New Language", desc: "Practical tips for easing the transition into a new language environment and simple strategies to support language development at home.", link: "http://subscribepage.io/newlanguageatnursery", emoji: "🏫" },
];

const blogPosts = [
  { title: "Raising a Bilingual Toddler: 5 Tips for Success", excerpt: "Raising a bilingual toddler is an exciting journey filled with adorable mispronunciations, impressive language mixing, and the joy of watching your little one navigate the world in two languages.", link: "https://bilingualroadmap.com/bilingual-toddler-tips/", img: "https://bilingualroadmap.com/wp-content/uploads/2024/11/3.jpg" },
  { title: "What I Was Doing Wrong in My Bilingual Family", excerpt: "This is the story of when I realised what I was doing wrong. I was overwhelmed by all the theories of bilingual parenting. Then it all clicked...", link: "https://bilingualroadmap.com/what-i-was-doing-wrong-in-my-bilingual-family/", img: "https://bilingualroadmap.com/wp-content/uploads/2024/09/story-of-when-I-realised.webp" },
  { title: "The Power of a Bilingual Community", excerpt: "It takes a village to raise a child. When it comes to bilingual parenting, it can feel like you need two villages — one for each language! Here's how to find your people.", link: "https://bilingualroadmap.com/bilingual-community/", img: "https://bilingualroadmap.com/wp-content/uploads/2024/09/raise-a-child.webp" },
  { title: "The Unexpected Language Teachers: Pets and Bilingualism", excerpt: "Ever heard of a bilingual dog? About four years ago, my family adopted a Spanish greyhound. What happened next surprised even me.", link: "https://bilingualroadmap.com/bilingual-pets/", img: "https://bilingualroadmap.com/wp-content/uploads/2024/09/bilingual-dog.webp" },
];

const testimonials = [
  { summary: "From overwhelmed to expert bilingual mum — with Katharine's support.", quote: "Before connecting with Katharine, our family's bilingualism felt like an uphill battle. We were trying to fit in two languages equally at home and it left us feeling overwhelmed and unsure if we were doing it right. But with Katharine's coaching, everything changed. Now our children are flourishing and I feel like an expert bilingual mom — to the extent that I feel confident advising other families like mine!", name: "Simone G.", title: "Coaching client", initial: "S" },
  { summary: "We left our first session feeling empowered and hopeful.", quote: "We went away from our first session feeling so empowered and hopeful. The homework and follow up questions during our intro session were already so helpful. You understood perfectly our challenges and concerns. Thank you!", name: "Sarah", title: "Coaching client", initial: "S" },
  { summary: "A bilingual household built with intention, purpose, and lasting impact.", quote: "Before starting, we struggled with consistency, had no real plan for our daughter's bilingual future, and lacked clear, shared goals as a family. The program changed all of that. We're now more confident and aligned as a family in our bilingual journey, and we highly recommend this program to anyone serious about raising bilingual children.", name: "Christina & Miguel", title: "Coaching clients", initial: "C" },
];

const heroStats = [
  { val: "20+", label: "Years of teaching experience" },
  { val: "200+", label: "TV episodes presenting" },
  { val: "2", label: "Books published" },
];

const aboutTimeline = [
  { icon: "🎭", text: "Founded La Hora del Cuento — English children's theatre in Spain" },
  { icon: "📺", text: "Presented 200+ episodes of national children's TV show in English" },
  { icon: "🌍", text: "Founding member of Bilingual Family (formerly PEaCH)" },
  { icon: "📚", text: "Author of Fluent Families + Toddler Talk Times Two" },
];

const navDropdownItems = [
  { label: "📚 Books", href: "#books" },
  { label: "💻 Online Course", href: "#online-course" },
  { label: "🌿 Coaching", href: "#coaching" },
];

const footerLinks = [
  { href: "https://bilingualroadmap.com/blog/", label: "Blog" },
  { href: "https://bilingualroadmap.com/privacy-policy/", label: "Privacy Policy" },
  { href: "https://bilingualroadmap.com/terms-and-conditions/", label: "Terms" },
  { href: "mailto:hello@bilingualroadmap.com", label: "Contact" },
];

function handleImageError(img, fallbackClass) {
  const wrap = img.closest(`.${fallbackClass}`);
  if (wrap) wrap.classList.add(`${fallbackClass}--fallback`);
  img.classList.add(`${img.classList[0]}--hidden`);
}

// ─── Components ────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navClass = ["bilingual-nav", scrolled ? "bilingual-nav--scrolled" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={navClass}>
      <a href="#home">
        {logoFailed ? (
          <span className="bilingual-nav__logo-text">Bilingual Roadmap</span>
        ) : (
          <img
            src="http://bilingualroadmap.com/wp-content/uploads/2021/05/Master_Logo-03.jpg"
            alt="Bilingual Roadmap"
            className="bilingual-nav__logo"
            onError={() => setLogoFailed(true)}
          />
        )}
      </a>

      <div className="bilingual-nav__links">
        <a href="#home" className="bilingual-nav__link">Home</a>
        <a href="#about" className="bilingual-nav__link">About</a>

        <div
          className="bilingual-nav__dropdown-wrap"
          onMouseEnter={() => setServicesOpen(true)}
          onMouseLeave={() => setServicesOpen(false)}
        >
          <a href="#services" className="bilingual-nav__link">Services ▾</a>
          {servicesOpen && (
            <div className="bilingual-nav__dropdown">
              {navDropdownItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="bilingual-nav__dropdown-link"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <a href="#blog" className="bilingual-nav__link">Blog</a>
        <a href="#contact" className="bilingual-nav__link">Contact</a>

        <a
          href="https://bilingualroadmap.systeme.io/coaching"
          target="_blank"
          rel="noopener noreferrer"
          className="bilingual-btn bilingual-btn--primary bilingual-btn--nav"
        >
          Work With Me
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="bilingual-hero">
      <div className="bilingual-hero__blob bilingual-hero__blob--sage" />
      <div className="bilingual-hero__blob bilingual-hero__blob--rose" />

      <div className="bilingual-container bilingual-container--860 bilingual-hero__inner">
        <Reveal>
          <div className="bilingual-eyebrow">
            Bilingual Roadmap · Katharine Cannings
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="bilingual-heading-1">
            Helping you{" "}
            <span className="bilingual-heading-1__accent">navigate</span>{" "}
            bilingual parenting
            <br />
            with confidence.
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="bilingual-lead">
            Imagine a world where your child can effortlessly switch between languages, embracing diverse cultures with ease. My mission is to make this dream a reality for your family.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="bilingual-hero__actions">
            <a href="#coaching" className="bilingual-btn bilingual-btn--primary">
              Discover How I Can Help
            </a>
            <a href="#about" className="bilingual-btn bilingual-btn--outline">
              Meet Katharine
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="bilingual-hero__stats">
            {heroStats.map((s) => (
              <div key={s.label}>
                <p className="bilingual-hero__stat-value">{s.val}</p>
                <p className="bilingual-hero__stat-label">{s.label}</p>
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
    <section className="bilingual-pain">
      <div className="bilingual-container bilingual-container--980">
        <Reveal>
          <div className="bilingual-section-header">
            <LeafDivider />
            <h2 className="bilingual-heading-2">
              Nurture Your Child&apos;s Bilingual Future Today
            </h2>
            <p className="bilingual-lead bilingual-lead--section">
              Have you ever wondered how to successfully navigate the challenges of raising bilingual children in a busy, modern world? You&apos;re not alone.
            </p>
          </div>
        </Reveal>

        <div className="bilingual-pain__grid">
          {painPoints.map((p, i) => (
            <Reveal key={p.headline} delay={i * 0.06}>
              <div className="bilingual-pain__card">
                <div className="bilingual-pain__emoji">{p.emoji}</div>
                <h3 className="bilingual-heading-3">{p.headline}</h3>
                <p className="bilingual-body bilingual-body--sm">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial1() {
  const t = testimonials[0];
  return (
    <section className="bilingual-testimonial bilingual-testimonial--sage">
      <div className="bilingual-container bilingual-container--720">
        <Reveal>
          <p className="bilingual-testimonial__quote">&ldquo;{t.quote}&rdquo;</p>
          <div className="bilingual-testimonial__author">
            <div className="bilingual-testimonial__avatar bilingual-testimonial__avatar--ghost">
              {t.initial}
            </div>
            <div>
              <p className="bilingual-testimonial__name">{t.name}</p>
              <p className="bilingual-testimonial__role">{t.title}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="bilingual-about">
      <div className="bilingual-container bilingual-container--980">
        <div className="bilingual-about__grid">
          <Reveal direction="left">
            <div className="bilingual-about__photo-wrap">
              <div className="bilingual-about__photo">
                <img
                  src="https://bilingualroadmap.com/wp-content/uploads/2024/08/3.png"
                  alt="Katharine Cannings"
                  className="bilingual-about__photo-img"
                  onError={(e) =>
                    handleImageError(e.currentTarget, "bilingual-about__photo")
                  }
                />
              </div>
              <div className="bilingual-about__badge">
                <p className="bilingual-about__badge-value">20+</p>
                <p className="bilingual-about__badge-label">Years Experience</p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div>
              <div className="bilingual-eyebrow bilingual-eyebrow--about">
                About Katharine
              </div>
              <h2 className="bilingual-heading-2 bilingual-heading-2--about">
                Welcome! I&apos;m Katharine Cannings.
              </h2>
              <p className="bilingual-body">
                I&apos;m here to help you navigate the rewarding journey of raising bilingual children. With over 20 years of experience in education and as a mother of two bilingual teenagers, I understand the challenges and joys that come with nurturing multilingualism at home.
              </p>
              <p className="bilingual-body bilingual-body--about-last">
                From founding an English-speaking children&apos;s theatre company in Spain to presenting a national children&apos;s TV show — and as a founding member of Bilingual Family, a worldwide organisation promoting bilingualism — I&apos;m committed to giving you the tools and support to integrate multiple languages into your child&apos;s daily routine seamlessly.
              </p>

              <div className="bilingual-about__timeline">
                {aboutTimeline.map((item) => (
                  <div key={item.text} className="bilingual-about__timeline-item">
                    <span className="bilingual-about__timeline-icon">{item.icon}</span>
                    <p className="bilingual-body bilingual-body--xs">{item.text}</p>
                  </div>
                ))}
              </div>

              <a
                href="https://bilingualroadmap.systeme.io/coaching"
                target="_blank"
                rel="noopener noreferrer"
                className="bilingual-btn bilingual-btn--primary bilingual-btn--primary-sm"
              >
                Let&apos;s Embark on This Journey Together →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  const theme = service.theme;
  return (
    <div
      id={service.id}
      className={`bilingual-service-card bilingual-service-card--${theme}`}
    >
      <div>
        <span className={`bilingual-service-card__tag bilingual-service-card__tag--${theme}`}>
          {service.tag}
        </span>
        <h3 className="bilingual-heading-3 bilingual-heading-3--service">
          {service.title}
        </h3>
        <p className={`bilingual-tagline bilingual-service-card__tagline--${theme}`}>
          {service.tagline}
        </p>
        <p className="bilingual-body bilingual-body--service">{service.body}</p>
        <a
          href={service.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`bilingual-btn bilingual-btn--primary-xs bilingual-btn--${theme}-service`}
        >
          {service.cta}
        </a>
      </div>
      <div>
        <p className="bilingual-label bilingual-label--includes">What&apos;s included:</p>
        {service.includes.map((item) => (
          <div key={item} className="bilingual-service-card__includes-item">
            <span className={`bilingual-service-card__bullet--${theme}`}>✦</span>
            <p className="bilingual-body bilingual-body--xs">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="bilingual-services">
      <div className="bilingual-container bilingual-container--1000">
        <Reveal>
          <div className="bilingual-section-header">
            <LeafDivider />
            <h2 className="bilingual-heading-2">Books, Course &amp; Coaching</h2>
            <p className="bilingual-lead bilingual-lead--section-narrow">
              Whether you&apos;re just starting out or looking for personalised guidance, there&apos;s a path for every family.
            </p>
          </div>
        </Reveal>

        <div className="bilingual-services__list">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial2() {
  const t = testimonials[1];
  return (
    <section className="bilingual-testimonial bilingual-testimonial--cream">
      <div className="bilingual-container bilingual-container--760">
        <Reveal>
          <div className="bilingual-testimonial__card">
            <span className="bilingual-testimonial__mark">&ldquo;</span>
            <p className="bilingual-testimonial__quote bilingual-testimonial__quote--dark">
              {t.quote}
            </p>
            <div className="bilingual-testimonial__author bilingual-testimonial__author--left">
              <div className="bilingual-testimonial__avatar bilingual-testimonial__avatar--sage">
                {t.initial}
              </div>
              <div>
                <p className="bilingual-testimonial__name bilingual-testimonial__name--dark">
                  {t.name}
                </p>
                <p className="bilingual-testimonial__role bilingual-testimonial__role--muted">
                  {t.title}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FreeResourcesSection() {
  return (
    <section className="bilingual-resources">
      <div className="bilingual-container bilingual-container--900">
        <Reveal>
          <div className="bilingual-section-header bilingual-section-header--resources">
            <LeafDivider />
            <h2 className="bilingual-heading-2 bilingual-heading-2--resources">
              Free Resources for Your Family
            </h2>
            <p className="bilingual-lead bilingual-lead--resources">
              Download these guides and start supporting your child&apos;s bilingual journey today — completely free.
            </p>
          </div>
        </Reveal>

        <div className="bilingual-resources__grid">
          {freeResources.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}>
              <a
                href={r.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bilingual-resources__link"
              >
                <div className="bilingual-resources__card">
                  <div className="bilingual-resources__emoji">{r.emoji}</div>
                  <p className="bilingual-label bilingual-label--coral">FREE DOWNLOAD</p>
                  <h3 className="bilingual-heading-3 bilingual-heading-3--card">{r.title}</h3>
                  <p className="bilingual-body bilingual-body--card">{r.desc}</p>
                  <p className="bilingual-link-text bilingual-link-text--coral">
                    Download Free →
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  return (
    <section id="blog" className="bilingual-blog">
      <div className="bilingual-container bilingual-container--1000">
        <Reveal>
          <div className="bilingual-section-header bilingual-section-header--blog">
            <LeafDivider />
            <h2 className="bilingual-heading-2">
              News &amp; Articles for Bilingual Families
            </h2>
            <p className="bilingual-lead bilingual-lead--blog">
              Practical advice, real stories, and fresh ideas to support your bilingual journey.
            </p>
          </div>
        </Reveal>

        <div className="bilingual-blog__grid">
          {blogPosts.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.07}>
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bilingual-blog__link"
              >
                <div className="bilingual-blog__card">
                  <div className="bilingual-blog__image-wrap">
                    <img
                      src={post.img}
                      alt={post.title}
                      className="bilingual-blog__image"
                      onError={(e) =>
                        handleImageError(e.currentTarget, "bilingual-blog__image-wrap")
                      }
                    />
                  </div>
                  <div className="bilingual-blog__body">
                    <p className="bilingual-label">Bilingual Family</p>
                    <h3 className="bilingual-heading-3 bilingual-heading-3--blog">
                      {post.title}
                    </h3>
                    <p className="bilingual-body bilingual-body--blog">{post.excerpt}</p>
                    <p className="bilingual-link-text bilingual-link-text--sage">
                      Read More →
                    </p>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial3() {
  const t = testimonials[2];
  return (
    <section className="bilingual-testimonial bilingual-testimonial--cream">
      <div className="bilingual-container bilingual-container--760">
        <Reveal>
          <p className="bilingual-testimonial__quote bilingual-testimonial__quote--centered">
            &ldquo;{t.quote}&rdquo;
          </p>
          <div className="bilingual-testimonial__author">
            <div className="bilingual-testimonial__avatar bilingual-testimonial__avatar--coral">
              {t.initial}
            </div>
            <div>
              <p className="bilingual-testimonial__name bilingual-testimonial__name--dark">
                {t.name}
              </p>
              <p className="bilingual-testimonial__role bilingual-testimonial__role--muted">
                {t.title}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  const [email, setEmail] = useState("");
  return (
    <section id="contact" className="bilingual-contact">
      <div className="bilingual-container bilingual-container--680">
        <Reveal>
          <h2 className="bilingual-heading-2 bilingual-heading-2--contact">
            Let&apos;s embark on this
            <br />
            <span className="bilingual-heading-2__italic">bilingual journey together.</span>
          </h2>
          <p className="bilingual-lead bilingual-lead--contact">
            Sign up to receive free resources, tips and news for parents in bilingual families. No spam — just practical support for your journey.
          </p>
          <div className="bilingual-contact__form">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="bilingual-contact__input"
            />
            <button type="button" className="bilingual-btn bilingual-btn--coral">
              Sign Up Free
            </button>
          </div>
          <p className="bilingual-contact__note">
            Or email directly:{" "}
            <a href="mailto:hello@bilingualroadmap.com" className="bilingual-contact__email-link">
              hello@bilingualroadmap.com
            </a>
          </p>
          <div className="bilingual-contact__social">
            <a
              href="http://www.facebook.com/bilingualroadmap"
              target="_blank"
              rel="noopener noreferrer"
              className="bilingual-contact__social-link"
            >
              Facebook
            </a>
            <a
              href="http://www.instagram.com/bilingualroadmap/"
              target="_blank"
              rel="noopener noreferrer"
              className="bilingual-contact__social-link"
            >
              Instagram
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bilingual-footer">
      <div className="bilingual-container bilingual-container--980 bilingual-footer__inner">
        <div>
          <p className="bilingual-footer__brand">Bilingual Roadmap</p>
          <p className="bilingual-footer__tagline">Creating your bilingual home</p>
        </div>
        <div className="bilingual-footer__links">
          {footerLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bilingual-footer__link"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="https://arshtechguru.square.site"
          target="_blank"
          rel="noopener noreferrer"
          className="bilingual-footer__credit"
        >
          ✦ Built by Arsh · Tech Concierge
        </a>
      </div>
    </footer>
  );
}

export default function BilingualRoadmap() {
  return (
    <div className="bilingual-page">
      <Nav />
      <Hero />
      <PainSection />
      <Testimonial1 />
      <AboutSection />
      <ServicesSection />
      <Testimonial2 />
      <FreeResourcesSection />
      <BlogSection />
      <Testimonial3 />
      <ContactSection />
      <Footer />
    </div>
  );
}
