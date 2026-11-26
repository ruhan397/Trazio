
import styles from './Tracking.module.css'

function Tracking() {
  return (
    <section className={styles.tracking} id="tracking">

      <div className={styles.trackingContent}>
        <span className={styles.trackingEyebrow}>
          <span className={styles.trackingDot}></span>
          REAL-TIME PARCEL TRACKING
        </span>

        <h2>
          Your Parcel.
          <br />
          <span>Always in Sight.</span>
        </h2>

        <p>
          
          Enter your tracking ID and know exactly
          where your parcel is.
        </p>

        <div className={styles.trackingForm}>
          <div className={styles.trackingInputWrap}>
            <span className={styles.trackingInputIcon}>⌕</span>
            <input
              type="text"
              placeholder="Enter your tracking ID"
              aria-label="Enter your tracking ID"
            />
          </div>

          <button className={styles.trackingButton}>
            Track Parcel <span>→</span>
          </button>
        </div>

        <div className={styles.trackingNote}>
          <span>✳</span>
          Your shipment updates, just one search away.
        </div>
      </div>

      <div className={styles.trackingVisual}>
        <div className={styles.trackingVisualTop}>
          <span>SHIPMENT OVERVIEW</span>
          <span className={styles.liveIndicator}>
            <span></span> LIVE
          </span>
        </div>

        <div className={styles.trackingPackage}>
          <div className={styles.packageIcon}>
            <svg viewBox="0 0 64 64" fill="none">
              <path d="M8 19L32 7L56 19V45L32 57L8 45V19Z"
                stroke="currentColor" strokeWidth="2.5"
                strokeLinejoin="round"/>
              <path d="M8 19L32 32L56 19M32 32V57"
                stroke="currentColor" strokeWidth="2.5"/>
              <path d="M20 13L44 26"
                stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>

          <div>
            <span className={styles.packageLabel}>YOUR PARCEL</span>
            <h3>On its way to you</h3>
            <p>Every delivery, one step closer.</p>
          </div>
        </div>

        <div className={styles.trackingTimeline}>

          <div className={`${styles.timelineStep} ${styles.completedStep}`}>
            <span className={styles.timelineMarker}>✓</span>
            <div>
              <strong>Parcel Confirmed</strong>
              <small>Shipment successfully registered</small>
            </div>
            <span className={styles.timelineStatus}>DONE</span>
          </div>

          <div className={`${styles.timelineStep} ${styles.completedStep}`}>
            <span className={styles.timelineMarker}>✓</span>
            <div>
              <strong>Picked Up</strong>
              <small>Parcel collected from sender</small>
            </div>
            <span className={styles.timelineStatus}>DONE</span>
          </div>

          <div className={`${styles.timelineStep} ${styles.currentStep}`}>
            <span className={styles.timelineMarker}>•</span>
            <div>
              <strong>In Transit</strong>
              <small>Moving towards destination</small>
            </div>
            <span className={styles.currentStatus}>ACTIVE</span>
          </div>

          <div className={styles.timelineStep}>
            <span className={styles.timelineMarker}></span>
            <div>
              <strong>Out for Delivery</strong>
              <small>On the way to your doorstep</small>
            </div>
          </div>

          <div className={styles.timelineStep}>
            <span className={styles.timelineMarker}></span>
            <div>
              <strong>Delivered</strong>
              <small>Parcel received successfully</small>
            </div>
          </div>

        </div>

        <div className={styles.trackingVisualFooter}>
          <span>POWERED BY TRAZIO</span>
          <span>✳</span>
        </div>
      </div>

    </section>
  )
}

export default Tracking
