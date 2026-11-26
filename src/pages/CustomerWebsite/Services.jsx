
import styles from './Services.module.css'

import parcelImage from '../../assets/parcel-delivery.jpg'
import expressImage from '../../assets/express-delivery.jpg'
import nationwideImage from '../../assets/nationwide-delivery.jpg'
import businessImage from '../../assets/business-logistics.jpg'

function Services() {
  return (
    <section className={styles.services} id="services">

      {/* Services Header */}
      <div className={styles.servicesHeader}>
        <div>
          <span className={styles.sectionEyebrow}>
            <span className={styles.cardDot}></span>
            WHAT WE OFFER
          </span>

          <h2>
            Everything Moves.
            <br />
            <span>We Make It Happen.</span>
          </h2>
        </div>
      </div>

      {/* Services Grid */}
      <div className={styles.servicesGrid}>

        {/* Parcel Delivery */}
        <div
          className={`${styles.serviceCard} ${styles.mainServiceCard}`}
          style={{ '--service-image': `url(${parcelImage})` }}
        >
          <div className={styles.cardTop}>
            <span className={styles.cardNumber}>
              <span className={styles.cardDot}></span>
              DELIVERY
            </span>
            <span className={styles.cardArrow}>↗</span>
          </div>

          <div className={styles.serviceIcon}>
            <svg viewBox="0 0 64 64" fill="none">
              <path d="M8 19L32 7L56 19V45L32 58L8 45V19Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
              <path d="M8 19L32 32L56 19M32 32V58" stroke="currentColor" strokeWidth="3" />
              <path d="M20 13L44 26M20 26L44 13" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          <h3>Parcel Delivery</h3>
          <p>
            Your parcels, delivered safely and right on time.
            Every shipment deserves reliable care.
          </p>

          <span className={styles.cardLink}>Explore Service →</span>
          <div className={styles.cardDecoration}>01</div>
        </div>

        {/* Express Delivery */}
        <div
          className={`${styles.serviceCard} ${styles.expressCard}`}
          style={{ '--service-image': `url(${expressImage})` }}
        >
          <div className={styles.cardContent}>
            <div className={styles.cardTop}>
              <span className={styles.cardNumber}>
                <span className={styles.cardDot}></span>
                EXPRESS
              </span>
              <span className={styles.cardArrow}>↗</span>
            </div>

            <div className={styles.serviceIcon}>
              <svg viewBox="0 0 64 64" fill="none">
                <path d="M36 5L13 35H29L25 59L51 25H35L36 5Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
              </svg>
            </div>

            <h3>Express Delivery</h3>
            <p>
              When time matters, we move faster.
              Priority delivery for urgent shipments.
            </p>
            <span className={styles.cardLink}>Explore Service →</span>
          </div>
        </div>

        {/* Nationwide Delivery */}
        <div
          className={`${styles.serviceCard} ${styles.coverageCard}`}
          style={{ '--service-image': `url(${nationwideImage})` }}
        >
          <div className={styles.cardContent}>
            <div className={styles.cardTop}>
              <span className={styles.cardNumber}>
                <span className={styles.cardDot}></span>
                COVERAGE
              </span>
              <span className={styles.cardArrow}>↗</span>
            </div>

            <div className={styles.serviceIcon}>
              <svg viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="25" stroke="currentColor" strokeWidth="3" />
                <path d="M7 32H57M32 7C19 20 19 44 32 57M32 7C45 20 45 44 32 57" stroke="currentColor" strokeWidth="2.5" />
                <path d="M12 19H52M12 45H52" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </div>

            <h3>Nationwide Delivery</h3>
            <p>
              Connecting people and businesses
              across the country.
            </p>
            <span className={styles.cardLink}>Explore Service →</span>
          </div>
        </div>

        {/* Business Logistics */}
        <div
          className={`${styles.serviceCard} ${styles.businessCard}`}
          style={{ '--service-image': `url(${businessImage})` }}
        >
          <div className={styles.cardContent}>
            <div className={styles.cardTop}>
              <span className={styles.cardNumber}>
                <span className={styles.cardDot}></span>
                BUSINESS
              </span>
              <span className={styles.cardArrow}>↗</span>
            </div>

            <div className={styles.serviceIcon}>
              <svg viewBox="0 0 64 64" fill="none">
                <rect x="10" y="8" width="44" height="49" rx="3" stroke="currentColor" strokeWidth="3" />
                <path d="M21 19H25M39 19H43M21 29H25M39 29H43M21 39H25M39 39H43" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <path d="M27 57V45H37V57" stroke="currentColor" strokeWidth="3" />
              </svg>
            </div>

            <h3>Business Logistics</h3>
            <p>
              Smarter shipping solutions that help
              your business grow without limits.
            </p>
            <span className={styles.cardLink}>Explore Service →</span>
          </div>
        </div>

      </div>

      {/* Services Footer */}
      <div className={styles.servicesFooter}>
        <span>BUILT FOR EVERY DELIVERY</span>
        <span>
          POWERED BY TRAZIO <b>✳</b>
        </span>
      </div>

    </section>
  )
}

export default Services
