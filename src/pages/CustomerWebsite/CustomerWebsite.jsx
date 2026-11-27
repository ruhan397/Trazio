
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

import styles from './CustomerWebsite.module.css'
import logo from '../../assets/trazio-logo-header.png'
import courierImage from '../../assets/courier-hero.png'
import Services from './Services'
import Tracking from './Tracking'

function CustomerWebsite() {
  const [user, setUser] = useState(null)
  const [fullName, setFullName] = useState('')
  const [authLoading, setAuthLoading] = useState(true)

  // Load current session and listen for auth changes
  useEffect(() => {
    let mounted = true

    async function loadSession() {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession()

      if (!mounted) return

      if (error) {
        console.error('Session error:', error.message)
      }

      setUser(session?.user ?? null)
      setAuthLoading(false)
    }

    loadSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null)
        setAuthLoading(false)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  // Load user's profile name
  useEffect(() => {
    let active = true

    async function loadProfile() {
      if (!user) {
        setFullName('')
        return
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .maybeSingle()

      if (error) {
        console.error('Profile loading error:', error.message)
      }

      if (active) {
        setFullName(
          data?.full_name ||
          user.user_metadata?.full_name ||
          user.email?.split('@')[0] ||
          'Account'
        )
      }
    }

    loadProfile()

    return () => {
      active = false
    }
  }, [user])

  // Logout
  async function handleLogout() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      console.error('Logout failed:', error.message)
      return
    }

    window.location.href = '/'
  }

  return (
    <main className={styles.page}>

      {/* Header */}
      <header className={styles.header}>
        <a href="#home" className={styles.brand}>
          <img src={logo} alt="TRAZIO Logo" />
        </a>

        <nav className={styles.nav}>
          <a href="#home" className={styles.activeLink}>Home</a>
          <a href="#services">Services</a>
          <a href="#tracking">Track Parcel</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* Authentication Navbar */}
        {!authLoading && (
          user ? (
            <div className={styles.loginButton}>
              <span>♟</span>
              <span>{fullName}</span>

              <button
                type="button"
                onClick={handleLogout}
                style={{
                  marginLeft: '10px',
                  border: 'none',
                  background: 'transparent',
                  color: 'inherit',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <a href="/auth" className={styles.loginButton}>
              <span>♟</span> Login / Register
            </a>
          )
        )}
      </header>

      {/* Hero */}
      <section className={styles.hero} id="home">
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span>🚚</span>
            SMART COURIER &amp; LOGISTICS
          </div>

          <h1>
            Delivering More.
            <br />
            Worrying <span>Less.</span>
          </h1>

          <p>
            Fast, reliable and secure delivery solutions.
            <br />
            TRAZIO makes every shipment simpler and smarter.
          </p>

          <div className={styles.heroActions}>
            <button className={styles.primaryButton}>
              Book a Parcel <span>→</span>
            </button>

            <button className={styles.secondaryButton}>
              <span>📍</span> Track Shipment
            </button>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <img
            src={courierImage}
            alt="TRAZIO courier delivering a parcel on a green scooter"
          />
        </div>
      </section>

      {/* WHY TRAZIO */}
      <section className={styles.ecosystem} id="ecosystem">

        <div className={styles.ecosystemHeader}>
          <div>
            <span className={styles.ecosystemEyebrow}>
              <span></span>
              WHY CHOOSE TRAZIO?
            </span>

            <h2>
              A Smarter Approach to
              <br />
              <span>Modern Logistics.</span>
            </h2>
          </div>
        </div>

        <div className={styles.ecosystemGrid}>

          {/* Feature 01 */}
          <div className={`${styles.ecosystemCard} ${styles.ecosystemFeatured}`}>
            <div className={styles.ecosystemCardTop}>
              <span className={styles.ecosystemCardLabel}>
                <span className={styles.ecosystemCardDot}></span>
                INTELLIGENCE
              </span>
            </div>

            <h3>AI Order Assistant</h3>

            <ul className={styles.featurePoints}>
              <li>TRAZIO helps you verify orders faster with less manual effort.</li>
              <li>Easier customer communication and smoother order confirmation.</li>
              <li>Spend less time on repetitive tasks and more time growing your business.</li>
            </ul>

            <div className={styles.ecosystemIcon}>
              <svg viewBox="0 0 64 64" fill="none">
                <rect x="9" y="14" width="46" height="35" rx="8"
                  stroke="currentColor" strokeWidth="2.5"/>
                <path d="M21 28H43M21 36H35"
                  stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round"/>
                <path d="M25 49V55M39 49V55M20 55H44"
                  stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round"/>
                <path d="M45 8L47 12L51 14L47 16L45 20L43 16L39 14L43 12L45 8Z"
                  fill="currentColor"/>
              </svg>
            </div>

            <span className={styles.ecosystemCardFooter}>
              INTELLIGENT AUTOMATION <span>✳</span>
            </span>
          </div>

          {/* Feature 02 */}
          <div className={styles.ecosystemCard}>
            <div className={styles.ecosystemCardTop}>
              <span className={styles.ecosystemCardLabel}>
                <span className={styles.ecosystemCardDot}></span>
                PREVENTION
              </span>
            </div>

            <h3>Smart RTO Prevention</h3>

            <ul className={styles.featurePoints}>
              <li>TRAZIO helps you identify potential delivery risks before dispatch.</li>
              <li>Reduce unnecessary returns through better order verification.</li>
              <li>Protect your earnings by minimizing failed deliveries and extra costs.</li>
            </ul>

            <div className={styles.ecosystemIcon}>
              <svg viewBox="0 0 64 64" fill="none">
                <path d="M32 7L53 16V30C53 43 44 53 32 58C20 53 11 43 11 30V16L32 7Z"
                  stroke="currentColor" strokeWidth="2.8"
                  strokeLinejoin="round"/>
                <path d="M22 32L29 39L43 25"
                  stroke="currentColor" strokeWidth="3"
                  strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            <span className={styles.ecosystemCardFooter}>
              RISK INTELLIGENCE <span>✳</span>
            </span>
          </div>

          {/* Feature 03 */}
          <div className={styles.ecosystemCard}>
            <div className={styles.ecosystemCardTop}>
              <span className={styles.ecosystemCardLabel}>
                <span className={styles.ecosystemCardDot}></span>
                PROFITABILITY
              </span>
            </div>

            <h3>Seller Profit Intelligence</h3>

            <ul className={styles.featurePoints}>
              <li>TRAZIO helps you track delivery expenses and business costs.</li>
              <li>Get better visibility into COD charges and return expenses.</li>
              <li>Understand your actual profit and make smarter decisions.</li>
            </ul>

            <div className={styles.ecosystemIcon}>
              <svg viewBox="0 0 64 64" fill="none">
                <rect x="9" y="12" width="46" height="41" rx="5"
                  stroke="currentColor" strokeWidth="2.5"/>
                <path d="M19 42V34M29 42V27M39 42V21"
                  stroke="currentColor" strokeWidth="3"
                  strokeLinecap="round"/>
                <path d="M17 23L27 18L36 22L47 15"
                  stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M41 15H47V21"
                  stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            <span className={styles.ecosystemCardFooter}>
              BUSINESS ANALYTICS <span>✳</span>
            </span>
          </div>

          {/* Feature 04 */}
          <div className={styles.ecosystemCard}>
            <div className={styles.ecosystemCardTop}>
              <span className={styles.ecosystemCardLabel}>
                <span className={styles.ecosystemCardDot}></span>
                OPTIMIZATION
              </span>
            </div>

            <h3>Smart Courier Selection</h3>

            <ul className={styles.featurePoints}>
              <li>TRAZIO helps you choose the right courier for every shipment.</li>
              <li>Compare delivery costs, estimated times and courier performance.</li>
              <li>Find the best balance between speed, cost and reliability.</li>
            </ul>

            <div className={styles.ecosystemIcon}>
              <svg viewBox="0 0 64 64" fill="none">
                <circle cx="15" cy="46" r="6"
                  stroke="currentColor" strokeWidth="2.5"/>
                <circle cx="49" cy="17" r="6"
                  stroke="currentColor" strokeWidth="2.5"/>
                <circle cx="43" cy="48" r="5"
                  stroke="currentColor" strokeWidth="2.5"/>
                <path d="M21 44C32 42 24 25 43 19M49 23C56 32 55 39 48 44"
                  stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round" strokeDasharray="4 4"/>
                <path d="M10 15H30M10 22H24"
                  stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round"/>
              </svg>
            </div>

            <span className={styles.ecosystemCardFooter}>
              SMART OPTIMIZATION <span>✳</span>
            </span>
          </div>

          {/* Feature 05 */}
          <div className={styles.ecosystemCard}>
            <div className={styles.ecosystemCardTop}>
              <span className={styles.ecosystemCardLabel}>
                <span className={styles.ecosystemCardDot}></span>
                MANAGEMENT
              </span>
            </div>

            <h3>Unified Business Dashboard</h3>

            <ul className={styles.featurePoints}>
              <li>TRAZIO helps you manage your delivery operations from one place.</li>
              <li>Track orders, shipments, payments and returns more easily.</li>
              <li>Keep your business organized without switching between platforms.</li>
            </ul>

            <div className={styles.ecosystemIcon}>
              <svg viewBox="0 0 64 64" fill="none">
                <rect x="8" y="9" width="48" height="46" rx="5"
                  stroke="currentColor" strokeWidth="2.5"/>
                <rect x="15" y="17" width="14" height="12" rx="2"
                  stroke="currentColor" strokeWidth="2.2"/>
                <rect x="35" y="17" width="14" height="12" rx="2"
                  stroke="currentColor" strokeWidth="2.2"/>
                <rect x="15" y="36" width="14" height="12" rx="2"
                  stroke="currentColor" strokeWidth="2.2"/>
                <path d="M35 42H49M35 47H44"
                  stroke="currentColor" strokeWidth="2.2"
                  strokeLinecap="round"/>
              </svg>
            </div>

            <span className={styles.ecosystemCardFooter}>
              CONNECTED MANAGEMENT <span>✳</span>
            </span>
          </div>

        </div>

        <div className={styles.ecosystemFooter}>
          <span>BUILT FOR SMARTER OPERATIONS</span>
          <span>TRAZIO <b>✳</b></span>
        </div>

      </section>

      {/* Separate Components */}
      <Services />
      <Tracking />

    </main>
  )
}

export default CustomerWebsite
