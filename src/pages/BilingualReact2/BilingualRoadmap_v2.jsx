/**
 * DEMO PAGE v2 — Built by Arsh Agarwal · Tech Concierge
 * Client: Katharine Cannings — Bilingual Roadmap
 * Design: Two Fish-inspired — scroll animations, ghost/stacked text, bold display type,
 *         numbered sequences, dramatic sections — softened to Katharine's warm organic palette
 */

import { useState, useEffect, useRef } from "react";

const SAGE       = "#7D9B76";
const SAGE_LT    = "#C8DBC4";
const SAGE_DIM   = "rgba(125,155,118,0.10)";
const SAGE_MID   = "#5C7A55";
const CORAL      = "#D97B6A";
const CORAL_LT   = "#F2C4BB";
const CREAM      = "#FAF7F2";
const OFF_WHITE  = "#F5F1EB";
const WARM_DARK  = "#1E1A16";
const DARK       = "#2C2422";
const MID        = "#6B6460";
const MUTED      = "#9B9490";
const WHITE      = "#FFFFFF";

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

function Reveal({ children, delay = 0, dir = "up", className = "" }) {
  const [ref, vis] = useInView();
  const t = { up: "translateY(48px)", left: "translateX(-40px)", right: "translateX(40px)", scale: "scale(0.94)", none: "none" };
  return (
    <div ref={ref} className={className} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : t[dir],
      transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s`
    }}>{children}</div>
  );
}

function GhostText({ text, size, color = SAGE }) {
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span aria-hidden="true" style={{
        position: "absolute", top: "0.06em", left: "0.04em",
        color: "transparent", WebkitTextStroke: `1px ${color}18`,
        fontSize: "inherit", fontFamily: "inherit", fontWeight: "inherit",
        letterSpacing: "inherit", userSelect: "none", whiteSpace: "pre"
      }}>{text}</span>
      <span style={{ position: "relative" }}>{text}</span>
    </span>
  );
}

function SectionLabel({ n, text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
      {n && <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: CORAL, letterSpacing: "0.18em", opacity: 0.8 }}>{n}</span>}
      {n && <div style={{ width: 28, height: 1, backgroundColor: CORAL, opacity: 0.35 }} />}
      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase", color: SAGE }}>{text}</span>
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
  { id: "coaching", n: "01", tag: "1:1 Support", title: "The Bilingual Roadmap Coaching Programme", tagline: "Your personalised, made-to-measure language plan.", body: "Imagine having a clear roadmap that breaks down the complexity of bilingualism into manageable steps. Personalised coaching, a detailed dossier, and ongoing support — so you feel confident, clear, and consistent.", items: ["Video coaching calls every two weeks", "Detailed family language dossier", "Quizzes, resources, and templates", "Ongoing email support", "Bonus follow-up sessions at 3 & 6 months"], cta: "Find Out More →", link: "https://bilingualroadmap.systeme.io/coaching", color: SAGE },
  { id: "online-course", n: "02", tag: "Online Course", title: "Create Your Bilingual Roadmap", tagline: "9 steps to your family's personalised language strategy.", body: "An empowering online course for bilingual families with young children. Video lessons and downloadable resources walk you through every step — addressing inconsistent progress, limited time, and varying proficiencies.", items: ["9-step personalised family language plan", "Video lessons + downloadable resources", "Works for all language combinations", "BONUS: 45-minute personal video consultation"], cta: "See More →", link: "https://bilingualroadmap.systeme.io/bilingual-roadmap-course", color: CORAL },
  { id: "books", n: "03", tag: "Books", title: "Books for Your Bilingual Journey", tagline: "Practical guides written from 20+ years of real experience.", body: "Whether you're navigating the toddler years or looking for a comprehensive family strategy, Katharine's books offer step-by-step guidance grounded in real-world experience and scientific research.", items: ["Fluent Families: A Roadmap to Your Bilingual Home", "Toddler Talk Times Two: The Essential Guide", "Packed with games, activities, and actionable tips", "Available on Amazon and direct"], cta: "Browse Books →", link: "https://amzn.eu/d/4iWkUWl", color: "#A08B6E" }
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
  const [svcOpen, setSvcOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "16px 40px",
      backgroundColor: scrolled ? "rgba(250,247,242,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? `1px solid ${SAGE_LT}50` : "none",
      transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)",
      display: "flex", alignItems: "center", justifyContent: "space-between"
    }}>
      <a href="#home">
        <img src="http://bilingualroadmap.com/wp-content/uploads/2021/05/Master_Logo-03.jpg"
          alt="Bilingual Roadmap" style={{ height: 42, objectFit: "contain" }}
          onError={e => { e.target.style.display = "none"; e.target.parentElement.innerHTML = `<span style="font-family:Cormorant Garamond,serif;font-weight:700;font-size:18px;color:${SAGE}">Bilingual Roadmap</span>`; }}
        />
      </a>
      <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
        {["#home|Home", "#about|About"].map(item => {
          const [href, label] = item.split("|");
          return (
            <a key={label} href={href} style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", color: DARK, textDecoration: "none", textTransform: "uppercase", transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = SAGE}
              onMouseLeave={e => e.currentTarget.style.color = DARK}
            >{label}</a>
          );
        })}
        <div style={{ position: "relative" }} onMouseEnter={() => setSvcOpen(true)} onMouseLeave={() => setSvcOpen(false)}>
          <a href="#services" style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", color: DARK, textDecoration: "none", textTransform: "uppercase", cursor: "pointer" }}>
            Services ▾
          </a>
          {svcOpen && (
            <div style={{
              position: "absolute", top: "calc(100% + 12px)", left: "50%", transform: "translateX(-50%)",
              backgroundColor: WHITE, borderRadius: 10, padding: "8px 0",
              boxShadow: `0 16px 48px rgba(0,0,0,0.1)`, minWidth: 168,
              border: `1px solid ${SAGE_LT}60`
            }}>
              {["#books|📚 Books", "#online-course|💻 Online Course", "#coaching|🌿 Coaching"].map(x => {
                const [href, label] = x.split("|");
                return (
                  <a key={label} href={href} style={{ display: "block", padding: "10px 20px", fontFamily: "'DM Mono', monospace", fontSize: 11, color: DARK, textDecoration: "none", transition: "background 0.15s" }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = SAGE_DIM}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
                  >{label}</a>
                );
              })}
            </div>
          )}
        </div>
        {["#blog|Blog", "#contact|Contact"].map(item => {
          const [href, label] = item.split("|");
          return (
            <a key={label} href={href} style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", color: DARK, textDecoration: "none", textTransform: "uppercase", transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = SAGE}
              onMouseLeave={e => e.currentTarget.style.color = DARK}
            >{label}</a>
          );
        })}
        <a href="https://bilingualroadmap.systeme.io/coaching" target="_blank" rel="noopener noreferrer"
          style={{ backgroundColor: SAGE, color: WHITE, fontFamily: "'DM Mono', monospace", fontWeight: 500, fontSize: 11, padding: "10px 24px", borderRadius: 2, textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", boxShadow: `0 0 24px ${SAGE}30`, transition: "opacity 0.2s" }}>
          Work With Me
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" style={{ minHeight: "100vh", backgroundColor: CREAM, display: "flex", flexDirection: "column", justifyContent: "center", padding: "120px 56px 80px", position: "relative", overflow: "hidden" }}>
      {/* Organic bg shapes */}
      <div style={{ position: "absolute", top: "8%", right: "-6%", width: 520, height: 520, borderRadius: "65% 35% 50% 50% / 55% 45% 55% 45%", backgroundColor: SAGE_LT, opacity: 0.18, pointerEvents: "none", transition: "all 0.3s" }} />
      <div style={{ position: "absolute", bottom: "3%", left: "-8%", width: 380, height: 380, borderRadius: "40% 60% 65% 35% / 45% 55% 45% 55%", backgroundColor: CORAL_LT, opacity: 0.14, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "55%", right: "18%", width: 180, height: 180, borderRadius: "50%", backgroundColor: SAGE, opacity: 0.06, pointerEvents: "none" }} />

      {/* Large ghost bg text */}
      <div style={{ position: "absolute", bottom: "5%", right: "-2%", fontFamily: "Cormorant Garamond, serif", fontSize: "18vw", fontWeight: 700, color: "transparent", WebkitTextStroke: `1px ${SAGE}10`, lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>B</div>

      <div style={{ maxWidth: 860, position: "relative" }}>
        <Reveal delay={0}>
          <SectionLabel text="Bilingual Family Consultant · Author · Coach" />
        </Reveal>
        <Reveal delay={0.1}>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: "clamp(3.2rem, 8vw, 7.5rem)", lineHeight: 0.95, color: DARK, marginBottom: 8, letterSpacing: "-0.01em" }}>
            <GhostText text="Helping you" color={SAGE} /><br />
            <span style={{ color: SAGE, fontStyle: "italic" }}>navigate</span><br />
            <GhostText text="bilingual parenting" color={SAGE} /><br />
            <span style={{ WebkitTextStroke: `1px ${DARK}50`, color: "transparent" }}>with confidence.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.25}>
          <p style={{ fontFamily: "Lato, sans-serif", fontSize: 18, lineHeight: 1.75, color: MID, maxWidth: 520, margin: "32px 0 40px" }}>
            Imagine a world where your child effortlessly switches between languages, embracing diverse cultures with ease. My mission is to make this dream a reality for your family.
          </p>
        </Reveal>
        <Reveal delay={0.35}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <a href="#coaching" style={{ backgroundColor: SAGE, color: WHITE, fontFamily: "'DM Mono', monospace", fontWeight: 500, fontSize: 12, padding: "16px 36px", borderRadius: 2, textDecoration: "none", letterSpacing: "0.12em", textTransform: "uppercase", boxShadow: `0 0 40px ${SAGE}35` }}>
              Discover How I Can Help
            </a>
            <a href="#about" style={{ color: DARK, fontFamily: "'DM Mono', monospace", fontWeight: 500, fontSize: 12, padding: "16px 24px", borderRadius: 2, textDecoration: "none", letterSpacing: "0.12em", textTransform: "uppercase", border: `1px solid ${SAGE_LT}` }}>
              Meet Katharine ↓
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.45}>
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap", marginTop: 72, paddingTop: 40, borderTop: `1px solid ${SAGE_LT}60` }}>
            {[{ v: "20+", l: "Years teaching" }, { v: "200+", l: "TV episodes" }, { v: "2", l: "Books published" }].map((s, i) => (
              <div key={i}>
                <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 44, fontWeight: 700, color: SAGE, lineHeight: 1, margin: 0 }}>{s.v}</p>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: MUTED, marginTop: 4, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.l}</p>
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
    <section style={{ backgroundColor: WARM_DARK, padding: "100px 56px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel n="— 01" text="You're in the right place if..." />
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: "clamp(2.4rem, 5vw, 4.2rem)", color: WHITE, marginBottom: 60, lineHeight: 1.05 }}>
            <GhostText text="Nurture" color={WHITE} /> your child's bilingual future.<br />
            <span style={{ color: SAGE, fontStyle: "italic" }}>Starting today.</span>
          </h2>
        </Reveal>

        {/* Grid with top border lines like Two Fish numbered cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 1, border: `1px solid rgba(255,255,255,0.06)`, borderRadius: 4, overflow: "hidden" }}>
          {painPoints.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div style={{ padding: "32px 28px", backgroundColor: "rgba(255,255,255,0.03)", borderRight: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", transition: "background 0.3s", cursor: "default" }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(125,155,118,0.1)"}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.03)"}
              >
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: SAGE, letterSpacing: "0.18em", marginBottom: 14 }}>{p.n}</p>
                <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: 19, color: WHITE, marginBottom: 10 }}>{p.h}</h3>
                <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, margin: 0 }}>{p.b}</p>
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
    <section style={{ backgroundColor: SAGE, padding: "56px 56px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
        <Reveal>
          <p style={{ fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)", color: WHITE, lineHeight: 1.75, marginBottom: 24 }}>"{t.q}"</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "center" }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: WHITE, fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: 15 }}>{t.i}</div>
            <div style={{ textAlign: "left" }}>
              <p style={{ color: WHITE, fontFamily: "'DM Mono', monospace", fontSize: 12, fontWeight: 500, margin: 0, letterSpacing: "0.06em" }}>{t.n}</p>
              <p style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'DM Mono', monospace", fontSize: 10, margin: 0, letterSpacing: "0.08em" }}>{t.t}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" style={{ backgroundColor: CREAM, padding: "100px 56px", position: "relative", overflow: "hidden" }}>
      {/* Giant ghost 'K' */}
      <div style={{ position: "absolute", top: "50%", right: "-4%", transform: "translateY(-50%)", fontFamily: "Cormorant Garamond, serif", fontSize: "28vw", fontWeight: 700, color: "transparent", WebkitTextStroke: `1px ${SAGE}08`, lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>K</div>

      <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
        <Reveal dir="left">
          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: "42% 58% 55% 45% / 52% 48% 52% 48%", overflow: "hidden", aspectRatio: "1", border: `3px solid ${SAGE_LT}`, boxShadow: `0 24px 80px rgba(125,155,118,0.2)` }}>
              <img src="https://bilingualroadmap.com/wp-content/uploads/2024/08/3.png" alt="Katharine Cannings"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                onError={e => { e.target.parentElement.style.backgroundColor = SAGE_DIM; e.target.style.display = "none"; }}
              />
            </div>
            {/* Pink accent */}
            <div style={{ position: "absolute", bottom: -12, left: -12, right: 40, height: 2, backgroundColor: CORAL, opacity: 0.5 }} />
            {/* Floating credential */}
            <div style={{ position: "absolute", top: 24, right: -28, backgroundColor: WHITE, borderRadius: 10, padding: "14px 18px", boxShadow: `0 8px 32px rgba(0,0,0,0.1)`, border: `1px solid ${SAGE_LT}` }}>
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: 28, color: SAGE, margin: 0, lineHeight: 1 }}>20+</p>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: MUTED, margin: 0, letterSpacing: "0.08em", textTransform: "uppercase" }}>Years</p>
            </div>
          </div>
        </Reveal>

        <Reveal dir="right" delay={0.1}>
          <div>
            <SectionLabel n="— 02" text="About Katharine" />
            <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 3rem)", color: DARK, marginBottom: 20, lineHeight: 1.1 }}>
              Welcome! I'm Katharine Cannings.<br />
              <span style={{ color: SAGE, fontStyle: "italic" }}>Let's embark on this journey together.</span>
            </h2>
            <p style={{ fontFamily: "Lato, sans-serif", fontSize: 15, color: MID, lineHeight: 1.8, marginBottom: 14 }}>
              I'm here to help you navigate the rewarding journey of raising bilingual children. With over 20 years of experience in education and as a mother of two bilingual teenagers, I understand the challenges and joys that come with nurturing multilingualism at home.
            </p>
            <p style={{ fontFamily: "Lato, sans-serif", fontSize: 15, color: MID, lineHeight: 1.8, marginBottom: 28 }}>
              From founding an English-speaking children's theatre in Spain to presenting a national children's TV show — and as a founding member of Bilingual Family, a worldwide organisation promoting bilingualism — I'm committed to giving you the tools and support to make multiple languages a natural part of your child's daily routine.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 32 }}>
              {[
                ["🎭", "Founded La Hora del Cuento — English children's theatre in Spain"],
                ["📺", "Presented 200+ episodes of national children's TV in English"],
                ["🌍", "Founding member of Bilingual Family (formerly PEaCH)"],
                ["📚", "Author of Fluent Families + Toddler Talk Times Two"],
              ].map(([icon, text], i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 14px", borderLeft: `2px solid ${SAGE_LT}`, backgroundColor: SAGE_DIM, borderRadius: "0 6px 6px 0" }}>
                  <span style={{ fontSize: 15, flexShrink: 0 }}>{icon}</span>
                  <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: MID, margin: 0, lineHeight: 1.5 }}>{text}</p>
                </div>
              ))}
            </div>
            <a href="https://bilingualroadmap.systeme.io/coaching" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-block", backgroundColor: SAGE, color: WHITE, fontFamily: "'DM Mono', monospace", fontWeight: 500, fontSize: 11, padding: "14px 32px", borderRadius: 2, textDecoration: "none", letterSpacing: "0.12em", textTransform: "uppercase", boxShadow: `0 0 32px ${SAGE}25` }}>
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
    <section id="services" style={{ backgroundColor: OFF_WHITE, padding: "100px 56px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel n="— 03" text="Books, Course & Coaching" />
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: "clamp(2.4rem, 5vw, 4rem)", color: DARK, marginBottom: 60, lineHeight: 1.05 }}>
            Every family is<br />
            <span style={{ color: SAGE, fontStyle: "italic" }}>beautifully unique.</span>
          </h2>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <div id={s.id} style={{ backgroundColor: WHITE, borderRadius: 4, padding: "40px 40px", border: `1px solid rgba(0,0,0,0.06)`, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start", transition: "box-shadow 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = `0 8px 40px rgba(0,0,0,0.08)`}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
              >
                <div>
                  <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 18 }}>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: s.color, letterSpacing: "0.18em", opacity: 0.8 }}>{s.n}</span>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: s.color, border: `1px solid ${s.color}40`, padding: "3px 10px", borderRadius: 2, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.tag}</span>
                  </div>
                  <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: DARK, marginBottom: 8, lineHeight: 1.2 }}>{s.title}</h3>
                  <p style={{ fontFamily: "Lato, sans-serif", fontStyle: "italic", fontSize: 14, color: s.color, marginBottom: 14 }}>{s.tagline}</p>
                  <p style={{ fontFamily: "Lato, sans-serif", fontSize: 14, color: MID, lineHeight: 1.75, marginBottom: 24 }}>{s.body}</p>
                  <a href={s.link} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-block", backgroundColor: "transparent", border: `1px solid ${s.color}60`, color: s.color, fontFamily: "'DM Mono', monospace", fontWeight: 500, fontSize: 11, padding: "12px 24px", borderRadius: 2, textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = s.color; e.currentTarget.style.color = WHITE; }}
                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = s.color; }}
                  >{s.cta}</a>
                </div>
                <div style={{ paddingTop: 8 }}>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: MUTED, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>What's included</p>
                  {s.items.map((item, j) => (
                    <div key={j} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                      <span style={{ color: s.color, flexShrink: 0, marginTop: 1, fontSize: 13 }}>+</span>
                      <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: MID, margin: 0, lineHeight: 1.5 }}>{item}</p>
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
    <section style={{ backgroundColor: CREAM, padding: "90px 56px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel n="— 04" text="Free Resources" />
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", color: DARK, marginBottom: 48, lineHeight: 1.05 }}>
            Start your journey<br />
            <span style={{ color: CORAL, fontStyle: "italic" }}>with a free gift.</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {freeResources.map((r, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <a href={r.l} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
                <div style={{ backgroundColor: WHITE, borderRadius: 4, padding: "30px 26px", border: `1px solid rgba(0,0,0,0.06)`, height: "100%", transition: "all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = CORAL + "60"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 40px rgba(217,123,106,0.15)`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.06)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ fontSize: 28, marginBottom: 14 }}>{r.e}</div>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, fontWeight: 500, letterSpacing: "0.15em", color: CORAL, textTransform: "uppercase", marginBottom: 10 }}>Free Download</p>
                  <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: 18, color: DARK, marginBottom: 10 }}>{r.t}</h3>
                  <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: MID, lineHeight: 1.65, margin: "0 0 14px" }}>{r.d}</p>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: CORAL, fontWeight: 500, letterSpacing: "0.06em" }}>Download Free →</p>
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
    <section id="blog" style={{ backgroundColor: WARM_DARK, padding: "100px 56px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <SectionLabel n="— 05" text="News & Articles" />
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: "clamp(2.4rem, 5vw, 4rem)", color: WHITE, marginBottom: 56, lineHeight: 1.05 }}>
            Stories from the<br />
            <span style={{ color: SAGE, fontStyle: "italic" }}>bilingual journey.</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {blogPosts.map((p, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <a href={p.l} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
                <div style={{ backgroundColor: "rgba(255,255,255,0.05)", borderRadius: 4, overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)", height: "100%", transition: "all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${SAGE}50`; e.currentTarget.style.backgroundColor = "rgba(125,155,118,0.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)"; }}
                >
                  <div style={{ height: 160, overflow: "hidden" }}>
                    <img src={p.img} alt={p.t} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s" }}
                      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                      onMouseLeave={e => e.currentTarget.style.transform = "none"}
                      onError={e => { e.target.parentElement.style.backgroundColor = "rgba(125,155,118,0.15)"; e.target.style.display = "none"; }}
                    />
                  </div>
                  <div style={{ padding: "20px 20px 24px" }}>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, fontWeight: 500, color: SAGE, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Bilingual Family</p>
                    <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: 17, color: WHITE, marginBottom: 10, lineHeight: 1.4 }}>{p.t}</h3>
                    <p style={{ fontFamily: "Lato, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, marginBottom: 14 }}>{p.e}</p>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: SAGE, fontWeight: 500, letterSpacing: "0.06em" }}>Read More →</p>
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

function ContactSection() {
  const [email, setEmail] = useState("");
  return (
    <section id="contact" style={{ backgroundColor: CREAM, padding: "100px 56px", position: "relative", overflow: "hidden" }}>
      {/* Large soft blob */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 500, borderRadius: "50%", backgroundColor: SAGE, opacity: 0.04, filter: "blur(80px)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <Reveal>
          <SectionLabel n="— 06" text="Let's Talk" />
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: "clamp(2.4rem, 6vw, 5.5rem)", color: DARK, lineHeight: 0.95, marginBottom: 24 }}>
            Let's embark on<br />
            <span style={{ color: SAGE, fontStyle: "italic" }}>this journey together.</span>
          </h2>
          <p style={{ fontFamily: "Lato, sans-serif", fontSize: 17, color: MID, lineHeight: 1.7, maxWidth: 480, margin: "0 auto 44px" }}>
            Sign up to receive free resources, tips and news for parents in bilingual families. Practical support for your journey — straight to your inbox.
          </p>
          <div style={{ display: "flex", gap: 10, maxWidth: 460, margin: "0 auto 20px", flexWrap: "wrap" }}>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address"
              style={{ flex: 1, padding: "15px 22px", borderRadius: 2, border: `1px solid ${SAGE_LT}`, fontFamily: "Lato, sans-serif", fontSize: 14, outline: "none", backgroundColor: WHITE, minWidth: 200, transition: "border-color 0.2s" }}
              onFocus={e => e.currentTarget.style.borderColor = SAGE}
              onBlur={e => e.currentTarget.style.borderColor = SAGE_LT}
            />
            <button style={{ backgroundColor: SAGE, color: WHITE, fontFamily: "'DM Mono', monospace", fontWeight: 500, fontSize: 11, padding: "15px 28px", borderRadius: 2, border: "none", cursor: "pointer", letterSpacing: "0.1em", textTransform: "uppercase", boxShadow: `0 0 32px ${SAGE}30`, transition: "opacity 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >Sign Up Free</button>
          </div>
          <p style={{ fontFamily: "Lato, sans-serif", fontSize: 13, color: MUTED }}>
            Or:{" "}
            <a href="mailto:hello@bilingualroadmap.com" style={{ color: SAGE, fontWeight: 600, textDecoration: "none" }}>hello@bilingualroadmap.com</a>
          </p>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 32 }}>
            {[["Facebook", "http://www.facebook.com/bilingualroadmap"], ["Instagram", "http://www.instagram.com/bilingualroadmap/"]].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: MID, textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = SAGE}
                onMouseLeave={e => e.currentTarget.style.color = MID}
              >{label}</a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ backgroundColor: WARM_DARK, padding: "28px 56px", borderTop: `1px solid rgba(255,255,255,0.05)` }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div>
          <p style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 700, fontSize: 15, color: SAGE, margin: 0 }}>Bilingual Roadmap</p>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.25)", margin: "2px 0 0", letterSpacing: "0.06em" }}>Creating your bilingual home</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
          {[["Blog", "https://bilingualroadmap.com/blog/"], ["Privacy Policy", "https://bilingualroadmap.com/privacy-policy/"], ["Terms", "https://bilingualroadmap.com/terms-and-conditions/"], ["Contact", "mailto:hello@bilingualroadmap.com"]].map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Mono', monospace", fontSize: 10, textDecoration: "none", letterSpacing: "0.06em" }}>
              {label}
            </a>
          ))}
        </div>
        <a href="https://arshtechguru.square.site" target="_blank" rel="noopener noreferrer"
          style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.15)", textDecoration: "none", padding: "4px 10px", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 2, letterSpacing: "0.06em" }}>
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
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,700&family=Lato:wght@300;400;600&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: rgba(125,155,118,0.2); }
        html { scroll-behavior: smooth; }
        @media (max-width: 768px) {
          .two-col { grid-template-columns: 1fr !important; }
          .svc-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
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
