import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Still Life Retreat — 93 Acres in Durham, Ontario" },
      { name: "description", content: "93 acres of private woodland, meadow, and aquifer-fed lake in Durham, Ontario. A place to disconnect from the world and reconnect with what matters." },
      { property: "og:title", content: "Still Life Retreat" },
      { property: "og:description", content: "93 acres of private woodland, meadow, and aquifer-fed lake in Durham, Ontario" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

// ─── PALETTE ───────────────────────────────────────────────────────────────
const C = {
  bg:         "#0D4A47",
  bgAlt:      "#111410",
  bgDark:     "#091A18",
  gold:       "#C9973A",
  goldLight:  "#E8C97A",
  goldBright: "#F0D68A",
  cream:      "#F5EDD6",
  creamMuted: "#C8B99A",
  border:     "rgba(201,151,58,0.25)",
  borderGold: "rgba(201,151,58,0.5)",
};

const fonts = {
  display: "'Playfair Display', Georgia, serif",
  heading: "'Josefin Sans', sans-serif",
  body: "'Lora', Georgia, serif",
};

// ─── SHARED STYLES ──────────────────────────────────────────────────────────

const sectionPadding: React.CSSProperties = {
  padding: "100px 24px",
  maxWidth: "880px",
  margin: "0 auto",
};

const labelStyle: React.CSSProperties = {
  fontFamily: fonts.heading,
  fontSize: "12px",
  letterSpacing: "4px",
  textTransform: "uppercase",
  color: C.gold,
  marginBottom: "16px",
};

const h2Style: React.CSSProperties = {
  fontFamily: fonts.display,
  fontSize: "clamp(32px, 5vw, 48px)",
  color: C.cream,
  lineHeight: 1.2,
  marginBottom: "24px",
  fontWeight: 700,
};

const bodyStyle: React.CSSProperties = {
  fontFamily: fonts.body,
  fontSize: "17px",
  lineHeight: 1.8,
  color: C.creamMuted,
};

// ─── ART DECO SVG ELEMENTS ─────────────────────────────────────────────────

const DecoCorner = ({ style = {} }: { style?: React.CSSProperties }) => (
  <svg width="60" height="60" viewBox="0 0 60 60" style={style}>
    <path d="M0 0 L60 0 L60 8 L8 8 L8 60 L0 60 Z" fill={C.gold} opacity="0.6" />
    <path d="M0 0 L50 0 L50 3 L3 3 L3 50 L0 50 Z" fill={C.gold} opacity="0.3" />
  </svg>
);

const DecoSunburst = ({ width = 200 }: { width?: number }) => (
  <svg width={width} height="40" viewBox="0 0 200 40" style={{ display: "block", margin: "0 auto" }}>
    <line x1="0" y1="20" x2="70" y2="20" stroke={C.gold} strokeWidth="1" opacity="0.5" />
    <line x1="130" y1="20" x2="200" y2="20" stroke={C.gold} strokeWidth="1" opacity="0.5" />
    {[...Array(7)].map((_, i) => (
      <line
        key={i}
        x1="100"
        y1="20"
        x2={100 + Math.cos((i * Math.PI) / 6 - Math.PI / 2) * 18}
        y2={20 + Math.sin((i * Math.PI) / 6 - Math.PI / 2) * 18}
        stroke={C.gold}
        strokeWidth="1.5"
        opacity="0.6"
      />
    ))}
    <circle cx="100" cy="20" r="3" fill={C.gold} opacity="0.8" />
  </svg>
);

const DecoDivider = () => (
  <div style={{ padding: "40px 0", textAlign: "center" }}>
    <svg width="300" height="24" viewBox="0 0 300 24" style={{ display: "block", margin: "0 auto" }}>
      <line x1="0" y1="12" x2="120" y2="12" stroke={C.gold} strokeWidth="1" opacity="0.4" />
      <line x1="180" y1="12" x2="300" y2="12" stroke={C.gold} strokeWidth="1" opacity="0.4" />
      <polygon points="150,2 158,12 150,22 142,12" fill="none" stroke={C.gold} strokeWidth="1.5" opacity="0.6" />
      <polygon points="150,6 154,12 150,18 146,12" fill={C.gold} opacity="0.4" />
    </svg>
  </div>
);

const DecoBorderFrame = ({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ position: "relative", border: `1px solid ${C.border}`, padding: "48px 32px", ...style }}>
    <DecoCorner style={{ position: "absolute", top: -1, left: -1 }} />
    <DecoCorner style={{ position: "absolute", top: -1, right: -1, transform: "scaleX(-1)" }} />
    <DecoCorner style={{ position: "absolute", bottom: -1, left: -1, transform: "scaleY(-1)" }} />
    <DecoCorner style={{ position: "absolute", bottom: -1, right: -1, transform: "scale(-1)" }} />
    {children}
  </div>
);

// ─── FILM GRAIN OVERLAY ────────────────────────────────────────────────────
const FilmGrain = () => (
  <div
    style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      pointerEvents: "none", zIndex: 9999, opacity: 0.04, mixBlendMode: "overlay",
    }}
  >
    <svg width="100%" height="100%">
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves={3} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  </div>
);

// ─── SCROLL ANIMATION HOOK ─────────────────────────────────────────────────
const useScrollReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, visible] as const;
};

const RevealSection = ({ children, style = {}, delay = 0 }: { children: React.ReactNode; style?: React.CSSProperties; delay?: number }) => {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ─── HERO SECTION ───────────────────────────────────────────────────────────
const Hero = () => (
  <section
    style={{
      position: "relative", minHeight: "100vh",
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", textAlign: "center",
      background: C.bgDark,
      overflow: "hidden", padding: "40px 24px",
    }}
  >
    {/* Background video */}
    <video
      autoPlay
      muted
      loop
      playsInline
      style={{
        position: "absolute",
        top: 0, left: 0, width: "100%", height: "100%",
        objectFit: "cover", zIndex: 0,
      }}
    >
      <source src="/video/hero-bg.mp4" type="video/mp4" />
    </video>

    {/* Dark overlay */}
    <div
      style={{
        position: "absolute",
        top: 0, left: 0, width: "100%", height: "100%",
        background: "linear-gradient(180deg, rgba(9,26,24,0.75) 0%, rgba(13,74,71,0.6) 40%, rgba(9,26,24,0.8) 100%)",
        zIndex: 1,
      }}
    />

    {/* Decorative border */}
    <div
      style={{
        position: "absolute", top: "20px", left: "20px", right: "20px", bottom: "20px",
        border: `1px solid ${C.border}`, pointerEvents: "none", zIndex: 2,
      }}
    >
      <DecoCorner style={{ position: "absolute", top: -1, left: -1 }} />
      <DecoCorner style={{ position: "absolute", top: -1, right: -1, transform: "scaleX(-1)" }} />
      <DecoCorner style={{ position: "absolute", bottom: -1, left: -1, transform: "scaleY(-1)" }} />
      <DecoCorner style={{ position: "absolute", bottom: -1, right: -1, transform: "scale(-1)" }} />
    </div>

    {/* Hero content */}
    <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <DecoSunburst width={160} />

      <div style={{ marginTop: "32px", marginBottom: "16px" }}>
        <span style={{ ...labelStyle, fontSize: "11px", letterSpacing: "5px" }}>
          DURHAM, ONTARIO &nbsp;·&nbsp; 93 ACRES
        </span>
      </div>

      <h1
        style={{
          fontFamily: fonts.display, fontSize: "clamp(40px, 9vw, 88px)",
          fontWeight: 700, color: C.cream, lineHeight: 1.05,
          marginBottom: "8px", maxWidth: "800px",
        }}
      >
        Still Life
        <br />
        <span style={{ color: C.gold, fontStyle: "italic" }}>Retreat</span>
      </h1>

      <div style={{ margin: "28px 0" }}>
        <DecoSunburst width={120} />
      </div>

      <p
        style={{
          fontFamily: fonts.body, fontSize: "clamp(17px, 2.5vw, 21px)",
          color: C.creamMuted, maxWidth: "540px", lineHeight: 1.7,
          fontStyle: "italic", marginBottom: "48px",
        }}
      >
        Ninety-three acres of private woodland, meadow, and aquifer-fed lake —
        a place to disconnect from the world and reconnect with what matters.
      </p>

      <a
        href="#about"
        onClick={(e) => { e.preventDefault(); document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" }); }}
        style={{
          display: "inline-block", fontFamily: fonts.heading, fontSize: "12px",
          letterSpacing: "4px", textTransform: "uppercase", color: C.creamMuted,
          border: `1px solid ${C.border}`, padding: "14px 40px",
          textDecoration: "none", transition: "all 0.3s ease", cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = C.gold;
          el.style.color = C.gold;
          el.style.background = "rgba(201,151,58,0.08)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = C.border;
          el.style.color = C.creamMuted;
          el.style.background = "transparent";
        }}
      >
        Discover the Grounds
      </a>

      {/* Featured Event */}
      <div
        style={{
          marginTop: "48px", padding: "24px 32px",
          border: `1px solid ${C.border}`, background: "rgba(201,151,58,0.06)",
          textAlign: "center", maxWidth: "480px", position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute", top: "-10px", left: "50%",
            transform: "translateX(-50%)", background: C.gold, color: C.bgAlt,
            fontFamily: fonts.heading, fontSize: "9px", letterSpacing: "2px",
            textTransform: "uppercase", padding: "3px 14px",
          }}
        >
          Featured Event
        </div>

        <p
          style={{
            fontFamily: fonts.display, fontSize: "clamp(18px, 3vw, 24px)",
            color: C.cream, fontWeight: 600, lineHeight: 1.3, marginBottom: "4px",
          }}
        >
          A Roaring Twenties{" "}
          <span style={{ color: C.gold, fontStyle: "italic" }}>Night Under the Stars</span>
        </p>

        <p
          style={{
            fontFamily: fonts.heading, fontSize: "11px", letterSpacing: "2px",
            textTransform: "uppercase", color: C.creamMuted, marginBottom: "20px",
          }}
        >
          Saturday, August 15, 2026
        </p>

        <a
          href="https://event.stillliferetreat.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block", fontFamily: fonts.heading, fontSize: "11px",
            letterSpacing: "3px", textTransform: "uppercase", color: C.bgAlt,
            background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`,
            padding: "12px 32px", textDecoration: "none",
            transition: "all 0.3s ease", cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background = `linear-gradient(135deg, ${C.goldLight}, ${C.goldBright})`;
            el.style.transform = "translateY(-2px)";
            el.style.boxShadow = "0 8px 32px rgba(201,151,58,0.3)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background = `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`;
            el.style.transform = "translateY(0)";
            el.style.boxShadow = "none";
          }}
        >
          Event Details &amp; Tickets
        </a>
      </div>
    </div>
  </section>
);

// ─── ABOUT SECTION ──────────────────────────────────────────────────────────
const About = () => (
  <section id="about" style={{ background: C.bgAlt }}>
    <div style={sectionPadding}>
      <RevealSection>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={labelStyle}>The Retreat</p>
          <h2 style={h2Style}>
            A Quiet Corner of{" "}
            <span style={{ color: C.gold }}>Grey County</span>
          </h2>
        </div>
      </RevealSection>

      <RevealSection delay={0.15}>
        <DecoBorderFrame>
          <div style={{ ...bodyStyle, textAlign: "center" }}>
            <p style={{ marginBottom: "24px" }}>
              Tucked away in the small community of Durham within the municipality of
              West Grey, Still Life Retreat sits on 93 acres of private land — sprawling
              woodlands with walkable trails, spacious meadows, manicured gardens, and
              an aquifer-fed lake with a newly designed beach for swimming on warm days.
            </p>
            <p style={{ marginBottom: "24px" }}>
              For over thirty years, this property served as a place of rest and restoration,
              welcoming guests seeking quiet reflection and renewal. That spirit endures.
              The land is home to abundant wildlife, spectacular stargazing free from
              light pollution, and the kind of silence that makes you forget that city life exists.
            </p>
            <p>
              Today, Still Life Retreat operates as a wellness, retreat, event, and
              nature-based eco-tourism destination — an older farmhouse-style property
              with private rooms, ensuite bathrooms, and shared common areas. The interiors
              are rustic and unpretentious. The grounds are the main event.
            </p>
          </div>
        </DecoBorderFrame>
      </RevealSection>

      <DecoDivider />

      <RevealSection delay={0.2}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "32px",
            textAlign: "center",
          }}
        >
          {[
            { icon: "🌲", title: "93 Acres", desc: "Woodlands, meadows, gardens, and private trails to wander at your own pace." },
            { icon: "🏊", title: "Aquifer-Fed Lake", desc: "A newly designed beach and clean water for swimming on hot summer days." },
            { icon: "🌌", title: "Dark Sky Stargazing", desc: "Zero light pollution. The Milky Way is visible on clear nights." },
            { icon: "🔥", title: "Fire Pit & BBQ", desc: "Gather around the fire. Cook under the open sky. Stay as long as you like." },
          ].map((item) => (
            <div key={item.title} style={{ padding: "24px 16px" }}>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>{item.icon}</div>
              <h3
                style={{
                  fontFamily: fonts.heading, fontSize: "12px", letterSpacing: "3px",
                  textTransform: "uppercase", color: C.gold, marginBottom: "8px",
                }}
              >
                {item.title}
              </h3>
              <p style={{ ...bodyStyle, fontSize: "15px" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </RevealSection>
    </div>
  </section>
);

// ─── THE GROUNDS SECTION ────────────────────────────────────────────────────
const Grounds = () => (
  <section style={{ background: C.bg }}>
    <div style={sectionPadding}>
      <RevealSection>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={labelStyle}>The Grounds</p>
          <h2 style={h2Style}>
            Where the Land{" "}
            <span style={{ color: C.gold }}>Does the Talking</span>
          </h2>
        </div>
      </RevealSection>

      <RevealSection delay={0.15}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
          }}
        >
          {[
            {
              title: "The Woodlands & Trails",
              body: "Private walking trails wind through dense forest across the property. The canopy filters light into cathedral patterns. Deer, wild turkey, and songbirds are regular companions.",
            },
            {
              title: "The Meadows & Gardens",
              body: "Open meadows bordered by manicured gardens create natural gathering spaces. In summer, wildflowers carpet the fields. In autumn, the colours are extraordinary.",
            },
            {
              title: "The Water",
              body: "A spring-fed lake anchors the property — clean enough for swimming, quiet enough for reflection. The newly designed beach is the perfect spot to spend an afternoon doing absolutely nothing.",
            },
            {
              title: "After Dark",
              body: "With no light pollution for miles, the night sky here is something else entirely. The fire pit crackles. The stars appear. Time slows down to the pace it was always meant to move.",
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                padding: "36px 28px",
                border: `1px solid ${C.border}`,
                background: "rgba(13,74,71,0.15)",
              }}
            >
              <h3
                style={{
                  fontFamily: fonts.heading, fontSize: "12px", letterSpacing: "3px",
                  textTransform: "uppercase", color: C.gold, marginBottom: "16px",
                }}
              >
                {item.title}
              </h3>
              <p style={{ ...bodyStyle, fontSize: "15px" }}>{item.body}</p>
            </div>
          ))}
        </div>
      </RevealSection>
    </div>
  </section>
);

// ─── ACCOMMODATION SECTION ──────────────────────────────────────────────────
const Accommodation = () => (
  <section style={{ background: C.bgAlt }}>
    <div style={sectionPadding}>
      <RevealSection>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={labelStyle}>The Stay</p>
          <h2 style={h2Style}>
            Rustic Comfort.{" "}
            <span style={{ color: C.gold }}>Immaculate Care.</span>
          </h2>
        </div>
      </RevealSection>

      <RevealSection delay={0.15}>
        <DecoBorderFrame>
          <div style={{ ...bodyStyle, textAlign: "center" }}>
            <p style={{ marginBottom: "24px" }}>
              The farmhouse is older and unpretentious — no boutique hotel polish here, and
              that's the point. Private rooms each have their own ensuite bathroom. Common
              areas are shared. Everything is immaculately clean.
            </p>
            <p>
              You come here for the land, the sky, and the quiet. The house is where
              you sleep. The 93 acres outside the door are where you live.
            </p>
          </div>
        </DecoBorderFrame>
      </RevealSection>
    </div>
  </section>
);

// ─── EVENT CTA SECTION ──────────────────────────────────────────────────────
const EventCTA = () => (
  <section
    style={{
      background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bgDark} 100%)`,
      position: "relative",
    }}
  >
    <div style={{ ...sectionPadding, textAlign: "center" }}>
      <RevealSection>
        <p style={labelStyle}>Upcoming Event</p>
        <h2 style={{ ...h2Style, fontSize: "clamp(28px, 5vw, 44px)" }}>
          A Roaring Twenties{" "}
          <span style={{ color: C.gold, fontStyle: "italic" }}>Night Under the Stars</span>
        </h2>
        <p style={{ ...bodyStyle, maxWidth: "540px", margin: "0 auto 16px", textAlign: "center" }}>
          On August 15th, 2026, the grounds transform into a 1920s speakeasy under
          the open sky — live music from Tell It To Sweeney and The Honeyrunners,
          light hors d'oeuvres, Roaring Twenties costumes required, and dancing
          until the stars tell you to stop.
        </p>
        <p style={{ fontFamily: fonts.heading, fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", color: C.gold, marginBottom: "40px" }}>
          Saturday, August 15, 2026 &nbsp;·&nbsp; Limited Capacity &nbsp;·&nbsp; Costume Required
        </p>
      </RevealSection>

      <RevealSection delay={0.15}>
        <a
          href="https://event.stillliferetreat.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block", fontFamily: fonts.heading, fontSize: "13px",
            letterSpacing: "4px", textTransform: "uppercase", color: C.bgAlt,
            background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`,
            padding: "18px 52px", textDecoration: "none", transition: "all 0.3s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background = `linear-gradient(135deg, ${C.goldLight}, ${C.goldBright})`;
            el.style.transform = "translateY(-2px)";
            el.style.boxShadow = "0 8px 32px rgba(201,151,58,0.3)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background = `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`;
            el.style.transform = "translateY(0)";
            el.style.boxShadow = "none";
          }}
        >
          View Event &amp; Tickets
        </a>
      </RevealSection>
    </div>
  </section>
);

// ─── LOCATION / MAP SECTION ─────────────────────────────────────────────────
const Location = () => (
  <section style={{ background: C.bgAlt }}>
    <div style={sectionPadding}>
      <RevealSection>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={labelStyle}>Find Us</p>
          <h2 style={h2Style}>
            Deep in{" "}
            <span style={{ color: C.gold }}>Grey County</span>
          </h2>
          <p style={{ fontFamily: fonts.heading, fontSize: "12px", letterSpacing: "3px", textTransform: "uppercase", color: C.gold }}>
            394591 Concession 2, Durham, West Grey, ON &nbsp;·&nbsp; N0G 1R0
          </p>
        </div>
      </RevealSection>

      <RevealSection delay={0.15}>
        <div
          style={{
            border: `1px solid ${C.border}`, overflow: "hidden",
            height: "360px", background: C.bgDark,
          }}
        >
          <iframe
            title="Still Life Retreat Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5689.0!2d-80.8133!3d44.1767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s!2s394591+Concession+2,+Durham,+West+Grey,+ON!5e0!3m2!1sen!2sca!4v1"
            width="100%"
            height="360"
            style={{ border: 0, filter: "saturate(0.6) brightness(0.8) contrast(1.1)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </RevealSection>
    </div>
  </section>
);

// ─── FOOTER ─────────────────────────────────────────────────────────────────
const SiteFooter = () => (
  <footer
    style={{
      background: C.bgAlt, borderTop: `1px solid ${C.border}`,
      padding: "60px 24px 40px", textAlign: "center",
    }}
  >
    <DecoSunburst width={120} />

    <p style={{ fontFamily: fonts.display, fontSize: "20px", color: C.cream, fontStyle: "italic", margin: "24px 0 32px" }}>
      "Come for the quiet. Stay for the stars."
    </p>

    <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap", marginBottom: "32px" }}>
      {[
        { label: "Shannon Leroux", url: "https://www.shannonleroux.com" },
        { label: "Roaring Twenties Event", url: "https://event.stillliferetreat.com" },
      ].map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: fonts.heading, fontSize: "11px", letterSpacing: "2px",
            textTransform: "uppercase", color: C.creamMuted, textDecoration: "none",
            transition: "color 0.3s",
          }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = C.gold)}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = C.creamMuted)}
        >
          {link.label}
        </a>
      ))}
    </div>

    <div style={{ width: "60px", height: "1px", background: C.border, margin: "0 auto 24px" }} />

    <p style={{ fontFamily: fonts.body, fontSize: "12px", color: C.creamMuted, opacity: 0.5 }}>
      © 2026 Still Life Retreat. Site by{" "}
      <a href="https://lumin8.agency" target="_blank" rel="noopener noreferrer" style={{ color: C.creamMuted, textDecoration: "none" }}>
        Lumin8
      </a>
      .
    </p>
  </footer>
);

// ─── GLOBAL STYLES ──────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=Josefin+Sans:wght@300;400;600&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');

    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      background: ${C.bgAlt};
      color: ${C.cream};
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    ::selection {
      background: ${C.gold};
      color: ${C.bgAlt};
    }

    @media (max-width: 600px) {
      section > div { padding-left: 16px !important; padding-right: 16px !important; }
    }
  `}</style>
);

// ─── MAIN PAGE ──────────────────────────────────────────────────────────────
function Index() {
  return (
    <>
      <GlobalStyles />
      <FilmGrain />
      <Hero />
      <About />
      <Grounds />
      <Accommodation />
      <EventCTA />
      <Location />
      <SiteFooter />
    </>
  );
}
