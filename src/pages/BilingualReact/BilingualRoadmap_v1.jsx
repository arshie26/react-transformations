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

// ─── Brand Colors ─────────────────────────────────────────────
const SAGE       = "#7D9B76";
const SAGE_LT    = "#C8DBC4";
const SAGE_DIM   = "rgba(125,155,118,0.12)";
const CORAL      = "#D97B6A";
const CORAL_LT   = "#F2C4BB";
const CREAM      = "#FAF7F2";
const WARM_WHITE = "#FFFFFF";
const DUSTY_ROSE = "#E8C4BD";
const DARK       = "#2C2C2C";
const MID        = "#666666";
const MUTED      = "#999999";

// ─── Scroll animation hook ─────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, direction = "up" }) {
  const [ref, visible] = useInView();
  const transforms = {
    up: "translateY(32px)",
    left: "translateX(-32px)",
    right: "translateX(32px)",
    none: "none"
  };
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : transforms[direction],
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`
    }}>
      {children}
    </div>
  );
}

// ─── Divider ───────────────────────────────────────────────────
function LeafDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, margin: "0 auto 32px", maxWidth: 200 }}>
      <div style={{ flex: 1, height: 1, backgroundColor: SAGE_LT }} />
      <span style={{ fontSize: 16, color: SAGE }}>✦</span>
      <div style={{ flex: 1, height: 1, backgroundColor: SAGE_LT }} />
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
    color: SAGE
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
    color: CORAL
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
    color: "#A08B6E"
  }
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

// ─── Components ────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "14px 32px",
      backgroundColor: scrolled ? "rgba(250,247,242,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${SAGE_LT}` : "none",
      transition: "all 0.4s ease",
      display: "flex", alignItems: "center", justifyContent: "space-between"
    }}>
      <a href="#home">
        <img
          src="http://bilingualroadmap.com/wp-content/uploads/2021/05/Master_Logo-03.jpg"
          alt="Bilingual Roadmap"
          style={{ height: 44, width: "auto", objectFit: "contain" }}
          onError={e => {
            e.target.style.display = "none";
            e.target.parentElement.innerHTML = '<span style="font-family:Playfair Display,serif;font-weight:700;font-size:16px;color:#7D9B76">Bilingual Roadmap</span>';
          }}
        />
      </a>

      {/* Desktop nav */}
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {[
          { label: "Home", href: "#home" },
          { label: "About", href: "#about" },
        ].map((item) => (
          <a key={item.label} href={item.href} style={{
            fontFamily: "Lato, sans-serif", fontSize: 14, fontWeight: 600,
            color: DARK, textDecoration: "none", letterSpacing: "0.05em",
            transition: "color 0.2s"
          }}
            onMouseEnter={e => e.currentTarget.style.color = SAGE}
            onMouseLeave={e => e.currentTarget.style.color = DARK}
          >{item.label}</a>
        ))}

        {/* Services dropdown */}
        <div style={{ position: "relative" }}
          onMouseEnter={() => setServicesOpen(true)}
          onMouseLeave={() => setServicesOpen(false)}
        >
          <a href="#services" style={{
            fontFamily: "Lato, sans-serif", fontSize: 14, fontWeight: 600,
            color: DARK, textDecoration: "none", letterSpacing: "0.05em",
            transition: "color 0.2s", cursor: "pointer"
          }}>Services ▾</a>
          {servicesOpen && (
            <div style={{
              position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)",
              backgroundColor: WARM_WHITE, borderRadius: 8, padding: "8px 0",
              boxShadow: "0 8px 32px rgba(0,0,0,0.12)", minWidth: 160,
              border: `1px solid ${SAGE_LT}`, marginTop: 8
            }}>
              {[
                { label: "📚 Books", href: "#books" },
                { label: "💻 Online Course", href: "#online-course" },
                { label: "🌿 Coaching", href: "#coaching" },
              ].map(item => (
                <a key={item.label} href={item.href} style={{
                  display: "block", padding: "10px 20px",
                  fontFamily: "Lato, sans-serif", fontSize: 13, color: DARK,
                  textDecoration: "none", transition: "background 0.2s"
                }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = SAGE_DIM}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
                >{item.label}</a>
              ))}
            </div>
          )}
        </div>

        {[
          { label: "Blog", href: "#blog" },
          { label: "Contact", href: "#contact" },
        ].map((item) => (
          <a key={item.label} href={item.href} style={{
            fontFamily: "Lato, sans-serif", fontSize: 14, fontWeight: 600,
            color: DARK, textDecoration: "none", letterSpacing: "0.05em",
            transition: "color 0.2s"
          }}
            onMouseEnter={e => e.currentTarget.style.color = SAGE}
            onMouseLeave={e => e.currentTarget.style.color = DARK}
          >{item.label}</a>
        ))}

        <a href="https://bilingualroadmap.systeme.io/coaching" target="_blank" rel="noopener noreferrer"
          style={{
            backgroundColor: SAGE, color: WARM_WHITE,
            fontFamily: "Lato, sans-serif", fontWeight: 700,
            fontSize: 13, padding: "10px 22px", borderRadius: 99,
            textDecoration: "none", letterSpacing: "0.05em",
            transition: "opacity 0.2s"
          }}>
          Work With Me
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" style={{
      minHeight: "100vh", backgroundColor: CREAM,
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "120px 48px 80px", position: "relative", overflow: "hidden"
    }}>
      {/* Soft organic blob */}
      <div style={{
        position: "absolute", top: "10%", right: "-5%",
        width: 500, height: 500, borderRadius: "62% 38% 46% 54% / 60% 44% 56% 40%",
        backgroundColor: SAGE_LT, opacity: 0.25, pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", bottom: "5%", left: "-8%",
        width: 400, height: 400, borderRadius: "40% 60% 70% 30% / 45% 55% 45% 55%",
        backgroundColor: DUSTY_ROSE, opacity: 0.2, pointerEvents: "none"
      }} />

      <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <Reveal delay={0}>
          <div style={{
            display: "inline-block", fontFamily: "Lato, sans-serif",
            fontSize: 12, fontWeight: 700, letterSpacing: "0.2em",
            textTransform: "uppercase", color: SAGE, marginBottom: 20
          }}>
            Bilingual Roadmap · Katharine Cannings
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.4rem, 6vw, 4.8rem)",
            fontWeight: 700, color: DARK, lineHeight: 1.15,
            marginBottom: 12
          }}>
            Helping you{" "}
            <span style={{ color: SAGE, fontStyle: "italic" }}>navigate</span>{" "}
            bilingual parenting
            <br />with confidence.
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p style={{
            fontFamily: "Lato, sans-serif", fontSize: 19, lineHeight: 1.75,
            color: MID, maxWidth: 580, margin: "24px auto 36px"
          }}>
            Imagine a world where your child can effortlessly switch between languages, embracing diverse cultures with ease. My mission is to make this dream a reality for your family.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <a href="#coaching" style={{
              backgroundColor: SAGE, color: WARM_WHITE,
              fontFamily: "Lato, sans-serif", fontWeight: 700,
              fontSize: 15, padding: "16px 36px", borderRadius: 99,
              textDecoration: "none", boxShadow: `0 4px 24px ${SAGE}40`,
              transition: "all 0.3s"
            }}>Discover How I Can Help</a>
            <a href="#about" style={{
              backgroundColor: "transparent", color: SAGE,
              fontFamily: "Lato, sans-serif", fontWeight: 600,
              fontSize: 15, padding: "16px 28px", borderRadius: 99,
              textDecoration: "none", border: `2px solid ${SAGE_LT}`,
              transition: "all 0.3s"
            }}>Meet Katharine</a>
          </div>
        </Reveal>

        {/* Credential strip */}
        <Reveal delay={0.4}>
          <div style={{
            display: "flex", flexWrap: "wrap", justifyContent: "center",
            gap: 28, marginTop: 60, paddingTop: 40,
            borderTop: `1px solid ${SAGE_LT}`
          }}>
            {[
              { val: "20+", label: "Years of teaching experience" },
              { val: "200+", label: "TV episodes presenting" },
              { val: "2", label: "Books published" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: SAGE, margin: 0, lineHeight: 1 }}>{s.val}</p>
                <p style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: MUTED, marginTop: 4, letterSpacing: "0.06em", textTransform: "uppercase" }}>{s.label}</p>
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
    <section style={{ backgroundColor: WARM_WHITE, padding: "90px 48px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <LeafDivider />
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 700, color: DARK, marginBottom: 16
            }}>
              Nurture Your Child's Bilingual Future Today
            </h2>
            <p style={{ fontFamily: "Lato, sans-serif", fontSize: 17, color: MID, maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
              Have you ever wondered how to successfully navigate the challenges of raising bilingual children in a busy, modern world? You're not alone.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {painPoints.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div style={{
                backgroundColor: CREAM, borderRadius: 16, padding: "28px 24px",
                border: `1px solid ${SAGE_LT}`,
                transition: "transform 0.3s, box-shadow 0.3s"
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px rgba(125,155,118,0.15)`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ fontSize: 28, marginBottom: 12 }}>{p.emoji}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 17, color: DARK, marginBottom: 8 }}>{p.headline}</h3>
                <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: MID, lineHeight: 1.7, margin: 0 }}>{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonial 1 — scattered after pain points
function Testimonial1() {
  return (
    <section style={{ backgroundColor: SAGE, padding: "60px 48px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
        <Reveal>
          <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "clamp(1rem, 2.5vw, 1.3rem)", color: WARM_WHITE, lineHeight: 1.75, marginBottom: 24 }}>
            "{testimonials[0].quote}"
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "center" }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: WARM_WHITE, fontWeight: 700, fontFamily: "'Playfair Display', serif", fontSize: 16 }}>
              {testimonials[0].initial}
            </div>
            <div style={{ textAlign: "left" }}>
              <p style={{ color: WARM_WHITE, fontFamily: "Lato, sans-serif", fontWeight: 700, fontSize: 14, margin: 0 }}>{testimonials[0].name}</p>
              <p style={{ color: "rgba(255,255,255,0.7)", fontFamily: "Lato, sans-serif", fontSize: 12, margin: 0 }}>{testimonials[0].title}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" style={{ backgroundColor: CREAM, padding: "90px 48px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <Reveal direction="left">
            <div style={{ position: "relative" }}>
              <div style={{
                borderRadius: "40% 60% 60% 40% / 50% 50% 50% 50%",
                overflow: "hidden", aspectRatio: "1",
                border: `4px solid ${SAGE_LT}`,
                boxShadow: `0 20px 60px rgba(125,155,118,0.2)`
              }}>
                <img
                  src="https://bilingualroadmap.com/wp-content/uploads/2024/08/3.png"
                  alt="Katharine Cannings"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                  onError={e => { e.target.parentElement.style.backgroundColor = SAGE_DIM; e.target.style.display = "none"; }}
                />
              </div>
              {/* Floating badge */}
              <div style={{
                position: "absolute", bottom: 16, right: -16,
                backgroundColor: WARM_WHITE, borderRadius: 12, padding: "12px 18px",
                boxShadow: `0 8px 24px rgba(0,0,0,0.12)`, border: `1px solid ${SAGE_LT}`
              }}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, color: SAGE, margin: 0, lineHeight: 1 }}>20+</p>
                <p style={{ fontFamily: "Lato, sans-serif", fontSize: 11, color: MID, margin: 0, letterSpacing: "0.05em" }}>Years Experience</p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div>
              <div style={{ display: "inline-block", fontFamily: "Lato, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: SAGE, marginBottom: 16 }}>About Katharine</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 700, color: DARK, marginBottom: 20, lineHeight: 1.2 }}>
                Welcome! I'm Katharine Cannings.
              </h2>
              <p style={{ fontFamily: "Lato, sans-serif", fontSize: 15, color: MID, lineHeight: 1.8, marginBottom: 14 }}>
                I'm here to help you navigate the rewarding journey of raising bilingual children. With over 20 years of experience in education and as a mother of two bilingual teenagers, I understand the challenges and joys that come with nurturing multilingualism at home.
              </p>
              <p style={{ fontFamily: "Lato, sans-serif", fontSize: 15, color: MID, lineHeight: 1.8, marginBottom: 24 }}>
                From founding an English-speaking children's theatre company in Spain to presenting a national children's TV show — and as a founding member of Bilingual Family, a worldwide organisation promoting bilingualism — I'm committed to giving you the tools and support to integrate multiple languages into your child's daily routine seamlessly.
              </p>

              {/* Timeline */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {[
                  { icon: "🎭", text: "Founded La Hora del Cuento — English children's theatre in Spain" },
                  { icon: "📺", text: "Presented 200+ episodes of national children's TV show in English" },
                  { icon: "🌍", text: "Founding member of Bilingual Family (formerly PEaCH)" },
                  { icon: "📚", text: "Author of Fluent Families + Toddler Talk Times Two" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{item.icon}</span>
                    <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: MID, margin: 0, lineHeight: 1.5 }}>{item.text}</p>
                  </div>
                ))}
              </div>
              <a href="https://bilingualroadmap.systeme.io/coaching" target="_blank" rel="noopener noreferrer"
                style={{
                  backgroundColor: SAGE, color: WARM_WHITE,
                  fontFamily: "Lato, sans-serif", fontWeight: 700,
                  fontSize: 14, padding: "14px 28px", borderRadius: 99,
                  textDecoration: "none", display: "inline-block"
                }}>
                Let's Embark on This Journey Together →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" style={{ backgroundColor: WARM_WHITE, padding: "90px 48px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <LeafDivider />
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 700, color: DARK, marginBottom: 16
            }}>
              Books, Course & Coaching
            </h2>
            <p style={{ fontFamily: "Lato, sans-serif", fontSize: 17, color: MID, maxWidth: 520, margin: "0 auto" }}>
              Whether you're just starting out or looking for personalised guidance, there's a path for every family.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <div id={s.id} style={{
                backgroundColor: CREAM, borderRadius: 20, padding: "40px 40px",
                border: `1px solid ${s.color}30`,
                display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start",
                boxShadow: `0 4px 24px rgba(0,0,0,0.05)`
              }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <span style={{
                      fontFamily: "Lato, sans-serif", fontSize: 11, fontWeight: 700,
                      letterSpacing: "0.15em", textTransform: "uppercase",
                      padding: "4px 12px", borderRadius: 99,
                      backgroundColor: `${s.color}20`, color: s.color
                    }}>{s.tag}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)", color: DARK, marginBottom: 8, lineHeight: 1.3 }}>{s.title}</h3>
                  <p style={{ fontFamily: "Lato, sans-serif", fontStyle: "italic", fontSize: 15, color: s.color, marginBottom: 14 }}>{s.tagline}</p>
                  <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: MID, lineHeight: 1.75, marginBottom: 24 }}>{s.body}</p>
                  <a href={s.link} target="_blank" rel="noopener noreferrer"
                    style={{
                      display: "inline-block", backgroundColor: s.color, color: WARM_WHITE,
                      fontFamily: "Lato, sans-serif", fontWeight: 700,
                      fontSize: 14, padding: "12px 28px", borderRadius: 99,
                      textDecoration: "none"
                    }}>
                    {s.cta}
                  </a>
                </div>
                <div>
                  <p style={{ fontFamily: "Lato, sans-serif", fontWeight: 700, fontSize: 13, color: DARK, marginBottom: 16, letterSpacing: "0.05em", textTransform: "uppercase" }}>What's included:</p>
                  {s.includes.map((item, j) => (
                    <div key={j} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                      <span style={{ color: s.color, flexShrink: 0, marginTop: 1 }}>✦</span>
                      <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: MID, margin: 0, lineHeight: 1.5 }}>{item}</p>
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

// Testimonial 2 — after services
function Testimonial2() {
  return (
    <section style={{ backgroundColor: CREAM, padding: "60px 48px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Reveal>
          <div style={{ backgroundColor: WARM_WHITE, borderRadius: 20, padding: "40px 48px", border: `1px solid ${SAGE_LT}`, position: "relative" }}>
            <span style={{ position: "absolute", top: 20, left: 28, fontFamily: "'Playfair Display', serif", fontSize: 60, color: SAGE_LT, lineHeight: 1 }}>"</span>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "clamp(1rem, 2vw, 1.15rem)", color: DARK, lineHeight: 1.8, marginBottom: 24, paddingTop: 20 }}>
              {testimonials[1].quote}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: SAGE, display: "flex", alignItems: "center", justifyContent: "center", color: WARM_WHITE, fontWeight: 700, fontFamily: "'Playfair Display', serif", fontSize: 16 }}>
                {testimonials[1].initial}
              </div>
              <div>
                <p style={{ color: DARK, fontFamily: "Lato, sans-serif", fontWeight: 700, fontSize: 14, margin: 0 }}>{testimonials[1].name}</p>
                <p style={{ color: MUTED, fontFamily: "Lato, sans-serif", fontSize: 12, margin: 0 }}>{testimonials[1].title}</p>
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
    <section style={{ backgroundColor: DUSTY_ROSE + "40", padding: "80px 48px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <LeafDivider />
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 700, color: DARK, marginBottom: 12 }}>
              Free Resources for Your Family
            </h2>
            <p style={{ fontFamily: "Lato, sans-serif", fontSize: 16, color: MID, maxWidth: 480, margin: "0 auto" }}>
              Download these guides and start supporting your child's bilingual journey today — completely free.
            </p>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
          {freeResources.map((r, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <a href={r.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
                <div style={{
                  backgroundColor: WARM_WHITE, borderRadius: 16, padding: "28px 24px",
                  border: `1px solid ${CORAL_LT}`, height: "100%",
                  transition: "transform 0.3s, box-shadow 0.3s"
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px rgba(217,123,106,0.2)`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ fontSize: 32, marginBottom: 12 }}>{r.emoji}</div>
                  <p style={{
                    fontFamily: "Lato, sans-serif", fontSize: 11, fontWeight: 700,
                    letterSpacing: "0.12em", textTransform: "uppercase",
                    color: CORAL, marginBottom: 8
                  }}>FREE DOWNLOAD</p>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16, color: DARK, marginBottom: 10 }}>{r.title}</h3>
                  <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: MID, lineHeight: 1.6, margin: 0 }}>{r.desc}</p>
                  <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: CORAL, fontWeight: 700, marginTop: 14 }}>Download Free →</p>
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
    <section id="blog" style={{ backgroundColor: WARM_WHITE, padding: "90px 48px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <LeafDivider />
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 700, color: DARK, marginBottom: 12 }}>
              News & Articles for Bilingual Families
            </h2>
            <p style={{ fontFamily: "Lato, sans-serif", fontSize: 16, color: MID, maxWidth: 480, margin: "0 auto" }}>
              Practical advice, real stories, and fresh ideas to support your bilingual journey.
            </p>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
          {blogPosts.map((post, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <a href={post.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
                <div style={{
                  backgroundColor: CREAM, borderRadius: 16, overflow: "hidden",
                  border: `1px solid ${SAGE_LT}`, height: "100%",
                  transition: "transform 0.3s, box-shadow 0.3s"
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px rgba(125,155,118,0.15)`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ height: 180, overflow: "hidden" }}>
                    <img src={post.img} alt={post.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
                      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                      onMouseLeave={e => e.currentTarget.style.transform = "none"}
                      onError={e => { e.target.parentElement.style.backgroundColor = SAGE_DIM; e.target.style.display = "none"; }}
                    />
                  </div>
                  <div style={{ padding: "20px 20px 24px" }}>
                    <p style={{ fontFamily: "Lato, sans-serif", fontSize: 11, fontWeight: 700, color: SAGE, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Bilingual Family</p>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16, color: DARK, marginBottom: 10, lineHeight: 1.4 }}>{post.title}</h3>
                    <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: MID, lineHeight: 1.65, marginBottom: 14 }}>{post.excerpt}</p>
                    <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, fontWeight: 700, color: SAGE }}>Read More →</p>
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

// Testimonial 3 — before contact
function Testimonial3() {
  return (
    <section style={{ backgroundColor: CREAM, padding: "60px 48px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 8 }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "clamp(1rem, 2.2vw, 1.2rem)", color: DARK, lineHeight: 1.8, marginBottom: 20, maxWidth: 640, margin: "0 auto 24px" }}>
              "{testimonials[2].quote}"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: CORAL, display: "flex", alignItems: "center", justifyContent: "center", color: WARM_WHITE, fontWeight: 700, fontFamily: "'Playfair Display', serif", fontSize: 16 }}>
                {testimonials[2].initial}
              </div>
              <div style={{ textAlign: "left" }}>
                <p style={{ color: DARK, fontFamily: "Lato, sans-serif", fontWeight: 700, fontSize: 14, margin: 0 }}>{testimonials[2].name}</p>
                <p style={{ color: MUTED, fontFamily: "Lato, sans-serif", fontSize: 12, margin: 0 }}>{testimonials[2].title}</p>
              </div>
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
    <section id="contact" style={{ backgroundColor: SAGE, padding: "90px 48px" }}>
      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <Reveal>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700, color: WARM_WHITE, marginBottom: 16, lineHeight: 1.2
          }}>
            Let's embark on this<br />
            <span style={{ fontStyle: "italic" }}>bilingual journey together.</span>
          </h2>
          <p style={{ fontFamily: "Lato, sans-serif", fontSize: 17, color: "rgba(255,255,255,0.85)", lineHeight: 1.7, marginBottom: 40, maxWidth: 480, margin: "0 auto 40px" }}>
            Sign up to receive free resources, tips and news for parents in bilingual families. No spam — just practical support for your journey.
          </p>
          <div style={{ display: "flex", gap: 12, maxWidth: 460, margin: "0 auto 24px", flexWrap: "wrap" }}>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email address"
              style={{
                flex: 1, padding: "14px 20px", borderRadius: 99, border: "none",
                fontFamily: "Lato, sans-serif", fontSize: 14,
                outline: "none", minWidth: 200
              }}
            />
            <button
              style={{
                backgroundColor: CORAL, color: WARM_WHITE,
                fontFamily: "Lato, sans-serif", fontWeight: 700,
                fontSize: 14, padding: "14px 28px", borderRadius: 99,
                border: "none", cursor: "pointer", transition: "opacity 0.2s"
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              Sign Up Free
            </button>
          </div>
          <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
            Or email directly:{" "}
            <a href="mailto:hello@bilingualroadmap.com" style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>
              hello@bilingualroadmap.com
            </a>
          </p>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 32 }}>
            <a href="http://www.facebook.com/bilingualroadmap" target="_blank" rel="noopener noreferrer"
              style={{ color: "rgba(255,255,255,0.8)", fontFamily: "Lato, sans-serif", fontSize: 13, textDecoration: "none" }}>Facebook</a>
            <a href="http://www.instagram.com/bilingualroadmap/" target="_blank" rel="noopener noreferrer"
              style={{ color: "rgba(255,255,255,0.8)", fontFamily: "Lato, sans-serif", fontSize: 13, textDecoration: "none" }}>Instagram</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ backgroundColor: DARK, padding: "28px 48px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div>
          <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 14, color: SAGE, margin: 0 }}>Bilingual Roadmap</p>
          <p style={{ fontFamily: "Lato, sans-serif", fontSize: 11, color: "#666", margin: "2px 0 0", letterSpacing: "0.05em" }}>Creating your bilingual home</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {[
            { href: "https://bilingualroadmap.com/blog/", label: "Blog" },
            { href: "https://bilingualroadmap.com/privacy-policy/", label: "Privacy Policy" },
            { href: "https://bilingualroadmap.com/terms-and-conditions/", label: "Terms" },
            { href: "mailto:hello@bilingualroadmap.com", label: "Contact" },
          ].map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
              style={{ color: "#666", fontFamily: "Lato, sans-serif", fontSize: 11, textDecoration: "none", letterSpacing: "0.06em" }}>
              {l.label}
            </a>
          ))}
        </div>
        <a href="https://arshtechguru.square.site" target="_blank" rel="noopener noreferrer"
          style={{
            fontFamily: "Lato, sans-serif", fontSize: 10, color: "#444",
            textDecoration: "none", padding: "4px 10px",
            border: "1px solid #333", borderRadius: 4, letterSpacing: "0.05em"
          }}>
          ✦ Built by Arsh · Tech Concierge
        </a>
      </div>
    </footer>
  );
}

export default function BilingualRoadmap() {
  return (
    <div style={{ backgroundColor: CREAM }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Lato:wght@300;400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: rgba(125,155,118,0.25); }
        html { scroll-behavior: smooth; }
        @media (max-width: 768px) {
          .two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>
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
