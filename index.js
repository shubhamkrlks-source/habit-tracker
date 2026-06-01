import Head from 'next/head'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import styles from '../styles/Landing.module.css'

const FEATURES = [
  { icon: '🔥', title: 'Streak Tracking', desc: 'Never break the chain. Visual streaks keep you accountable every single day.' },
  { icon: '📊', title: 'Progress Charts', desc: 'Beautiful heatmaps and weekly charts show exactly how consistent you\'ve been.' },
  { icon: '🎯', title: 'Smart Goals', desc: 'Set daily, weekly, or custom targets. The app adapts to your lifestyle.' },
  { icon: '🔔', title: 'Reminders', desc: 'Gentle nudges at the right time. Never forget what matters most.' },
  { icon: '🏆', title: 'Milestones', desc: 'Celebrate 7, 30, 100-day streaks with achievement badges.' },
  { icon: '📱', title: 'Works Offline', desc: 'Your data stays with you. No internet needed. Privacy first.' },
]

const TESTIMONIALS = [
  { name: 'Priya M.', role: 'Yoga Teacher', avatar: 'P', text: 'I\'ve tried every habit app. HabitForge is the only one I\'ve stuck with for 6 months.' },
  { name: 'Arjun S.', role: 'Software Engineer', avatar: 'A', text: 'The streak visualization is genuinely addictive. I haven\'t missed a workout in 90 days.' },
  { name: 'Ritu K.', role: 'Student', avatar: 'R', text: 'At ₹199 this is a steal. Transformed my study routine completely.' },
]

export default function Landing() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Head>
        <title>HabitForge — Build Unbreakable Habits</title>
      </Head>

      {/* NAV */}
      <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
        <div className={styles.navInner}>
          <span className={styles.logo}>
            <span className={styles.logoIcon}>◆</span> HabitForge
          </span>
          <div className={styles.navLinks}>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#reviews">Reviews</a>
          </div>
          <Link href="/app" className={styles.navCta}>Start Free →</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroBgCircle1} />
          <div className={styles.heroBgCircle2} />
          <div className={styles.heroBgGrid} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroTag}>
            <span>✦</span> The habit tracker that actually works
          </div>
          <h1 className={styles.heroTitle}>
            Build habits that
            <br />
            <em>stick forever.</em>
          </h1>
          <p className={styles.heroSubtitle}>
            Track streaks, visualize your consistency, and build the
            life you've been putting off. Simple. Beautiful. Yours.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/app" className={styles.btnPrimary}>
              Get Started Free
              <span className={styles.btnArrow}>→</span>
            </Link>
            <a href="#features" className={styles.btnGhost}>See how it works</a>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}><strong>10,000+</strong><span>Active Users</span></div>
            <div className={styles.statDivider} />
            <div className={styles.stat}><strong>4.9★</strong><span>Rating</span></div>
            <div className={styles.statDivider} />
            <div className={styles.stat}><strong>2M+</strong><span>Habits Tracked</span></div>
          </div>
        </div>

        {/* Mock App Preview */}
        <div className={styles.heroPreview}>
          <div className={styles.mockApp}>
            <div className={styles.mockHeader}>
              <div className={styles.mockDots}>
                <span /><span /><span />
              </div>
              <span className={styles.mockTitle}>Today's Habits</span>
            </div>
            <div className={styles.mockHabits}>
              {['Morning Run 🏃', 'Read 30 min 📚', 'Meditate 🧘', 'Drink Water 💧', 'No Sugar 🚫'].map((h, i) => (
                <div key={h} className={styles.mockHabit} style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className={`${styles.mockCheck} ${i < 3 ? styles.checked : ''}`}>
                    {i < 3 && '✓'}
                  </div>
                  <span>{h}</span>
                  {i < 3 && <span className={styles.mockStreak}>🔥 {12 - i * 3}</span>}
                </div>
              ))}
            </div>
            <div className={styles.mockProgress}>
              <span>Today's Progress</span>
              <div className={styles.mockBar}>
                <div className={styles.mockFill} style={{ width: '60%' }} />
              </div>
              <span className={styles.mockPercent}>3/5</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className={styles.features}>
        <div className="container">
          <div className={styles.sectionLabel}>Everything you need</div>
          <h2 className={styles.sectionTitle}>Built for consistency,<br />not complexity.</h2>
          <div className={styles.featuresGrid}>
            {FEATURES.map((f, i) => (
              <div key={f.title} className={styles.featureCard} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.howIt}>
        <div className="container">
          <div className={styles.sectionLabel}>How it works</div>
          <h2 className={styles.sectionTitle}>Three steps to<br />a better you.</h2>
          <div className={styles.steps}>
            {[
              { num: '01', title: 'Add your habits', desc: 'Choose from templates or create custom habits. Set frequency, reminders, and goals.' },
              { num: '02', title: 'Check in daily', desc: 'One tap to mark complete. Watch your streaks grow. Feel the momentum build.' },
              { num: '03', title: 'Review & grow', desc: 'Weekly reports show patterns. Double down on what works. Drop what doesn\'t.' },
            ].map((s) => (
              <div key={s.num} className={styles.step}>
                <div className={styles.stepNum}>{s.num}</div>
                <div className={styles.stepContent}>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className={styles.pricing}>
        <div className="container">
          <div className={styles.sectionLabel}>Simple pricing</div>
          <h2 className={styles.sectionTitle}>One price.<br />Everything included.</h2>
          <div className={styles.pricingCard}>
            <div className={styles.pricingBadge}>Most Popular</div>
            <div className={styles.pricingLeft}>
              <h3>HabitForge Pro</h3>
              <p>Everything you need to build lasting habits. No hidden fees, no subscription traps.</p>
              <ul className={styles.pricingFeatures}>
                {['Unlimited habits', 'Streak tracking & history', 'Progress heatmaps', 'Smart reminders', 'Achievement badges', 'Priority support', 'Lifetime updates', 'Export your data'].map(f => (
                  <li key={f}><span className={styles.tick}>✓</span>{f}</li>
                ))}
              </ul>
              <Link href="/app" className={styles.btnPrimary} style={{ display: 'inline-flex', marginTop: '2rem' }}>
                Buy Now — ₹199 <span className={styles.btnArrow}>→</span>
              </Link>
              <p className={styles.pricingNote}>One-time payment. Yours forever. 7-day money back guarantee.</p>
            </div>
            <div className={styles.pricingRight}>
              <div className={styles.priceDisplay}>
                <span className={styles.priceCurrency}>₹</span>
                <span className={styles.priceAmount}>199</span>
                <span className={styles.priceType}>one-time</span>
              </div>
              <div className={styles.pricingVsMonth}>
                vs ₹199/month elsewhere
              </div>
              <div className={styles.pricingSaving}>Save ₹2,189/yr</div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="reviews" className={styles.testimonials}>
        <div className="container">
          <div className={styles.sectionLabel}>What people say</div>
          <h2 className={styles.sectionTitle}>Real people,<br />real results.</h2>
          <div className={styles.testimonialsGrid}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className={styles.testimonialCard}>
                <p className={styles.testimonialText}>"{t.text}"</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar}>{t.avatar}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
                <div className={styles.testimonialStars}>★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.finalCta}>
        <div className="container">
          <h2>Your best habits start<br />today.</h2>
          <p>Join thousands of people who transformed their routines with HabitForge.</p>
          <Link href="/app" className={styles.btnPrimary} style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>
            Start Free → <span style={{ opacity: 0.7, fontSize: '0.85rem' }}>then ₹199</span>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <span className={styles.logo}><span className={styles.logoIcon}>◆</span> HabitForge</span>
            <span>Made with ♥ in India · ₹199 forever</span>
            <div className={styles.footerLinks}>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
