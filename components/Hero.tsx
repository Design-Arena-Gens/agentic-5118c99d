import styles from "./Hero.module.css";

const stats = [
  { label: "Peak Efficiency", value: "96.4%", sub: "Validated at 12,000 RPM" },
  { label: "Continuous Power", value: "42 kW", sub: "Liquid-cooled stator" },
  { label: "Power Density", value: "8.9 kW/kg", sub: "Carbon composite housing" }
];

export function Hero() {
  return (
    <section className={`section glass grid-surface ${styles.hero}`}>
      <div className={styles.content}>
        <span className="tagline">AuroraDrive X12</span>
        <h1 className={styles.title}>
          Best-in-class BLDC Motor, engineered for electric performance.
        </h1>
        <p className={styles.lede}>
          Discover the AuroraDrive X12 — an axial-flux, liquid-cooled BLDC platform that combines
          aerospace-grade materials, intelligent FOC control, and modular integration to deliver a
          new benchmark in torque density and acoustic neutrality.
        </p>
        <div className={styles.callouts}>
          <div className={styles.badge}>Model Release: Q4 2025</div>
          <div className={styles.badge}>Platform Readiness: Production-Intent</div>
        </div>
      </div>
      <div className={styles.statsPane}>
        <div className={styles.hologram}>
          <div className={styles.halo}></div>
          <div className={styles.motorCore}>
            <div className={styles.rotor}></div>
            <div className={styles.stator}></div>
            <div className={styles.fieldLines}></div>
          </div>
        </div>
        <div className={styles.statsGrid}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.statCard}>
              <span className={styles.statLabel}>{stat.label}</span>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statSub}>{stat.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
