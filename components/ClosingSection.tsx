import styles from "./ClosingSection.module.css";

export function ClosingSection() {
  return (
    <section className={`section glass grid-surface ${styles.wrapper}`}>
      <div className={styles.content}>
        <span className="tagline">Mission Ready</span>
        <h2>Let&apos;s activate your AuroraDrive X12 program</h2>
        <p>
          Book a technical deep dive with Aurora Labs engineers to review integration plans,
          accelerate homologation, and align on launch timelines. Our lab will ship an evaluation kit
          within 10 business days.
        </p>
        <div className={styles.actions}>
          <a className={styles.primaryButton} href="mailto:programs@auroralabs.ai">
            Schedule Technical Sync
          </a>
          <a className={styles.secondaryButton} href="https://cal.com/auroralabs/demo">
            Explore Live Demo
          </a>
        </div>
      </div>
    </section>
  );
}
