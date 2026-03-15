import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const heroImages = [
  "/images/(32).JPG",
  "/images/(35).JPG",
  "/images/(36).JPG",
  "/images/(37).JPG",
  "/images/(38).JPG",
  "/images/(40).JPG",
  "/images/(10).jpeg",
  "/images/(17).JPG",
  "/images/(18).JPG",
  "/images/(20).JPG",
  "/images/(24).JPG",
  "/images/(29).JPG",
  "/images/(31).JPG",
];

const memoryImages = [
  "/images/(32).JPG",
  "/images/(35).JPG",
  "/images/(36).JPG",
  "/images/(37).JPG",
  "/images/(38).JPG",
  "/images/(40).JPG",
];

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f8f3ef",
    color: "#2c241f",
    fontFamily: "Arial, Helvetica, sans-serif",
    overflowX: "hidden",
  },
  section: {
    width: "100%",
  },
  container: {
    width: "min(1100px, calc(100% - 32px))",
    margin: "0 auto",
  },
  hero: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    overflow: "hidden",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0.28), rgba(0,0,0,0.72))",
  },
  heroContent: {
    position: "relative",
    zIndex: 2,
    maxWidth: 720,
    color: "white",
    padding: "24px 0",
  },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    border: "1px solid rgba(255,255,255,0.3)",
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(6px)",
    borderRadius: 999,
    padding: "10px 16px",
    fontSize: 12,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: "clamp(2.6rem, 7vw, 5.5rem)",
    lineHeight: 1.02,
    margin: 0,
    fontWeight: 700,
  },
  heroText: {
    marginTop: 22,
    fontSize: "clamp(1rem, 2.4vw, 1.18rem)",
    lineHeight: 1.75,
    color: "rgba(255,255,255,0.92)",
  },
  buttonRow: {
    display: "flex",
    gap: 14,
    flexWrap: "wrap",
    marginTop: 26,
  },
  primaryButton: {
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    textDecoration: "none",
    padding: "14px 22px",
    borderRadius: 14,
    background: "white",
    color: "#2c241f",
    fontWeight: 700,
  },
  secondaryButton: {
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    textDecoration: "none",
    padding: "14px 22px",
    borderRadius: 14,
    background: "rgba(255,255,255,0.12)",
    color: "white",
    border: "1px solid rgba(255,255,255,0.28)",
    fontWeight: 700,
  },
  countdownWrap: {
    marginTop: 18,
  },
  countdownGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: 12,
    maxWidth: 620,
    marginTop: 12,
  },
  countdownCard: {
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.22)",
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(6px)",
    padding: "18px 14px",
    textAlign: "center",
  },
  countdownValue: {
    fontSize: 30,
    fontWeight: 700,
  },
  countdownLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: "0.18em",
    color: "rgba(255,255,255,0.75)",
    marginTop: 6,
  },
  card: {
    background: "white",
    borderRadius: 28,
    boxShadow: "0 12px 40px rgba(35, 21, 16, 0.08)",
    padding: "28px",
    margin: "24px 0",
  },
  eyebrow: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: "0.25em",
    color: "#d27b8e",
    fontWeight: 700,
  },
  heading: {
    fontSize: "clamp(1.7rem, 4vw, 2.5rem)",
    margin: "12px 0 0",
    lineHeight: 1.15,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 1.8,
    color: "#5f5751",
    marginTop: 20,
  },
  timelineWrap: {
    position: "relative",
    marginTop: 28,
    paddingLeft: 28,
  },
  timelineLine: {
    position: "absolute",
    left: 9,
    top: 0,
    bottom: 0,
    width: 2,
    background:
      "linear-gradient(to bottom, rgba(210,123,142,0.25), rgba(193,94,119,0.6), rgba(210,123,142,0.15))",
  },
  timelineList: {
    display: "grid",
    gap: 18,
  },
  timelineItemWrap: {
    position: "relative",
  },
  timelineDot: {
    position: "absolute",
    left: -25,
    top: 24,
    width: 14,
    height: 14,
    borderRadius: "50%",
    background: "#d27b8e",
    boxShadow: "0 0 0 6px rgba(210,123,142,0.15)",
  },
  timelineItem: {
    background: "#fbf7f5",
    border: "1px solid #eee2dc",
    borderRadius: 24,
    padding: "18px 18px 20px",
  },
  yearBadge: {
    display: "inline-block",
    background: "#ffe7ec",
    color: "#c15e77",
    borderRadius: 999,
    padding: "7px 12px",
    fontSize: 12,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    marginBottom: 10,
  },
  timelineTitle: {
    fontSize: 20,
    fontWeight: 700,
    margin: 0,
  },
  galleryTrackWrap: {
    overflow: "hidden",
    marginTop: 26,
  },
  galleryTrack: {
    display: "flex",
    gap: 14,
    width: "max-content",
    willChange: "transform",
  },
  galleryItem: {
    width: 180,
    height: 230,
    borderRadius: 24,
    overflow: "hidden",
    flex: "0 0 auto",
    boxShadow: "0 10px 25px rgba(35, 21, 16, 0.12)",
    background: "#eee",
  },
  giftPanel: {
    display: "grid",
    gridTemplateColumns: "1fr 1.1fr",
    background: "#2f221d",
    borderRadius: 30,
    overflow: "hidden",
    boxShadow: "0 18px 40px rgba(35, 21, 16, 0.2)",
  },
  giftImageWrap: {
    position: "relative",
    minHeight: 320,
  },
  giftImageText: {
    position: "absolute",
    inset: "auto 0 0 0",
    padding: 24,
    color: "white",
    background: "linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.12))",
  },
  giftDetails: {
    padding: 24,
  },
  copyField: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    background: "rgba(255,255,255,0.1)",
    color: "white",
    border: "1px solid rgba(255,255,255,0.16)",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    flexWrap: "wrap",
  },
  copyMeta: {
    minWidth: 0,
    flex: 1,
  },
  copyLabel: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.22em",
    color: "rgba(255,255,255,0.65)",
  },
  copyValue: {
    marginTop: 6,
    fontSize: 18,
    fontWeight: 600,
    wordBreak: "break-word",
  },
  copyButton: {
    border: 0,
    background: "white",
    color: "#2f221d",
    fontWeight: 700,
    borderRadius: 12,
    padding: "12px 16px",
    cursor: "pointer",
  },
  smallNote: {
    marginTop: 14,
    color: "rgba(255,255,255,0.82)",
    lineHeight: 1.7,
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 18,
    padding: 16,
  },
};

function BackgroundSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {heroImages.map((img, i) => (
        <img
          key={img + i}
          src={img}
          alt="Prenolan and Yuveshni"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: i === index ? 1 : 0,
            transition: "opacity 1.6s ease",
          }}
        />
      ))}
      <div style={styles.overlay} />
    </div>
  );
}

function Countdown() {
  const target = new Date("2026-05-30T00:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(target - now, 0);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [target]);

  const items = [
    ["Days", timeLeft.days],
    ["Hours", timeLeft.hours],
    ["Minutes", timeLeft.minutes],
    ["Seconds", timeLeft.seconds],
  ];

  return (
    <div style={styles.countdownWrap}>
      <div style={{ ...styles.eyebrow, color: "#f4c4d0" }}>
        Counting down to 30 May 2026
      </div>
      <div style={styles.countdownGrid}>
        {items.map(([label, value]) => (
          <div key={label} style={styles.countdownCard}>
            <div style={styles.countdownValue}>{value}</div>
            <div style={styles.countdownLabel}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CopyField({ label, value }) {
  const [copied, setCopied] = useState(false);

  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div style={styles.copyField}>
      <div style={styles.copyMeta}>
        <div style={styles.copyLabel}>{label}</div>
        <div style={styles.copyValue}>{value}</div>
      </div>
      <button type="button" onClick={doCopy} style={styles.copyButton}>
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export default function WeddingContributionPage() {
  const timeline = useMemo(
    () => [
      [
        "2016",
        "The Beginning",
        "Yuvi and Preno met in high school on the debate team, where their story began with competitive arguments, quick comebacks, and plenty of banter. Around the same time, Yuvi created a fake Instagram account to talk to Preno—bold, chaotic, and strangely effective. Through late-night messages they became close friends, although Preno briefly disappeared and ghosted Yuvi for a while, adding a little mystery to the growing connection.",
      ],
      [
        "2017",
        "Officially Dating",
        "After feelings became clear, they reconnected and officially started dating. ❤️",
      ],
      [
        "2018",
        "University Life Begins",
        "Preno was already at university while Yuvi was still in high school, focusing on her studies, while Preno approached academics a little more casually. 🍺",
      ],
      [
        "2019",
        "Growing Together",
        "Their relationship deepened as they balanced studies and life changes. They started going to university together and also met each other’s families. 🏫",
      ],
      [
        "2020",
        "Casual Jobs",
        "They both started working part-time—Yuvi as a tutor at DUT and Preno at The Great Yellow Brick Company. As university was wrapping up, they navigated the transition into the next stage of their lives. 💼",
      ],
      [
        "2021",
        "Lockdown Love",
        "During Covid lockdowns, they found creative ways to stay connected—talking through the gate like a dramatic movie scene and sometimes sneaking out just to see each other. 🤐",
      ],
      [
        "2022",
        "Bugzi Joins the Family",
        "Their baby guinea pig Bugzi became a much-loved addition to their little family. At the end of 2022, Yuvi got her first corporate job in Sandton at Huawei Technologies as a Network Engineer. 🐹",
      ],
      [
        "2023",
        "Sandton Adventures",
        "At the beginning of 2023, Preno got his first corporate job in Sandton at BlueSky as a Data Analyst. Life in Sandton began, Oreo joined the family, Yuvi finally bought her black Audi A1, Preno bought his white Ford Fiesta, and weekends together became sacred. 🏁🍔🌿",
      ],
      [
        "2024",
        "A Home of Their Own",
        "They moved in together and later bought a house, starting a new chapter of building a home and sharing everyday life. 🏡",
      ],
      [
        "2025",
        "A Difficult Goodbye",
        "They moved to Cape Town as jobs changed and life improved. Preno finally proposed, beginning the excitement of their next chapter. Later that year, they said goodbye to their beloved baby Bugzi. 💔",
      ],
      [
        "2026",
        "Wedding Planning",
        "The journey now leads to their biggest celebration yet: planning their wedding and preparing for the future together. 💍",
      ],
    ],
    []
  );

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <BackgroundSlideshow />
        <div style={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={styles.heroContent}
          >
            <div style={styles.pill}>Our Love Story</div>

            <h1 style={styles.heroTitle}>
              Prenolan <span style={{ color: "#f0b4c2" }}>&</span> Yuveshni
            </h1>

            <p style={styles.heroText}>
              We’re so excited to celebrate this special moment with the people
              we love most. Your presence means everything to us. For anyone who
              would like to spoil us a little, we’ve made it easy below.
            </p>

            <Countdown />

            <div style={styles.buttonRow}>
              <a href="#gift" style={styles.primaryButton}>
                See gift details
              </a>
              <a href="#story" style={styles.secondaryButton}>
                Our story timeline
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.card}>
            <div style={styles.eyebrow}>A little message</div>
            <h2 style={styles.heading}>The sweetest way to spoil us</h2>
            <p style={styles.paragraph}>
              Honestly, having you celebrate with us is already the greatest
              gift we could ask for. But for those who have asked about gifts, a
              little contribution toward our future together would mean so much
              to us. We’ve made everything nice and easy below.
            </p>
          </div>
        </div>
      </section>

      <section id="story" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.card}>
            <div style={styles.eyebrow}>Our story</div>
            <h2 style={styles.heading}>How I Met My Fiancé</h2>

            <div style={styles.timelineWrap}>
              <div style={styles.timelineLine} />
              <div style={styles.timelineList}>
                {timeline.map(([year, title, text]) => (
                  <motion.div
                    key={year + title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    style={styles.timelineItemWrap}
                  >
                    <div style={styles.timelineDot} />
                    <div style={styles.timelineItem}>
                      <div style={styles.yearBadge}>{year}</div>
                      <h3 style={styles.timelineTitle}>{title}</h3>
                      <p style={styles.paragraph}>{text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.card}>
            <div style={styles.eyebrow}>Little moments</div>
            <h2 style={styles.heading}>A few favourites from our camera roll</h2>

            <div style={styles.galleryTrackWrap}>
              <motion.div
                animate={{ x: [0, -1164] }}
                transition={{ repeat: Infinity, duration: 42, ease: "linear" }}
                style={styles.galleryTrack}
              >
                {[...memoryImages, ...memoryImages].map((img, i) => (
                  <div key={img + i} style={styles.galleryItem}>
                    <img
                      src={img}
                      alt={`Memory ${i + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section id="gift" style={{ ...styles.section, paddingBottom: 34 }}>
        <div style={styles.container}>
          <div style={styles.giftPanel}>
            <div style={styles.giftImageWrap}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, #7c5d56, #2f221d)",
                }}
              />
              <div style={styles.giftImageText}>
                <div style={{ ...styles.eyebrow, color: "#f4c4d0" }}>
                  A little wedding gift
                </div>
                <h3
                  style={{ fontSize: 32, margin: "10px 0 0", lineHeight: 1.1 }}
                >
                  Gift details
                </h3>
                <p
                  style={{
                    ...styles.paragraph,
                    color: "rgba(255,255,255,0.88)",
                  }}
                >
                  You can copy any detail below with one click.
                </p>
              </div>
            </div>

            <div style={styles.giftDetails}>
              <CopyField label="Bank" value="Standard Bank" />
              <CopyField label="Branch Name" value="Online Banking" />
              <CopyField label="Branch Code" value="7654" />
              <CopyField label="Account Holder" value="MR PRENOLAN P PILLAY" />
              <CopyField label="Account Number" value="10259695430" />
              <CopyField label="Account Type" value="Savings" />

              <div style={styles.smallNote}>
                Please pop your name in the reference so we know exactly who to
                thank properly ❤️
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
        }

        * {
          box-sizing: border-box;
        }

        @media (max-width: 860px) {
          div[style*="grid-template-columns: 1fr 1.1fr"] {
            grid-template-columns: 1fr !important;
          }

          div[style*="width: 180px"] {
            width: 150px !important;
            height: 195px !important;
          }

          div[style*="padding-left: 28px"] {
            padding-left: 22px !important;
          }

          div[style*="left: -25"] {
            left: -19px !important;
          }
        }
      `}</style>
    </div>
  );
}