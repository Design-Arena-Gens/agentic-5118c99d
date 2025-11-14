import styles from "./IntegrationSection.module.css";

const applications = [
  {
    sector: "Performance EV Platforms",
    compatibility: "Tesla Plaid retrofit, Rimac tech stack, bespoke hypercar builds",
    highlight: "Torque vectoring ready",
    checklist: ["Active thermal sync with battery loop", "EtherCAT & CAN-FD control gateway", "Dual inverter parallelization"]
  },
  {
    sector: "eVTOL Propulsion",
    compatibility: "6-8 rotor tilt-wing aircraft, distributed electric propulsion pods",
    highlight: "Low acoustic footprint",
    checklist: ["Redundant resolver channels", "MIL-STD-704F power conditioning", "Emergency glide-safe idle protocol"]
  },
  {
    sector: "Industrial Automation",
    compatibility: "High precision robotics, conveyor drives, CNC spindles",
    highlight: "Sub-arcsecond positioning",
    checklist: ["Industry 4.0 telemetry hooks", "SIL-3 safe torque off", "Ingress and chemical protection upgrades"]
  }
];

const integrationPillars = [
  {
    title: "Software SDK",
    detail: "TypeScript + Rust APIs deliver telemetry, live tuning, and over-the-air firmware updates."
  },
  {
    title: "Digital Twin",
    detail: "Vercel-hosted dashboard mirrors thermal, vibration & efficiency signatures for predictive maintenance."
  },
  {
    title: "Lifecycle Support",
    detail: "From design reviews to homologation, our program management office shepherds every launch."
  }
];

export function IntegrationSection() {
  return (
    <section className={`section glass ${styles.wrapper}`}>
      <div className={styles.header}>
        <span className="tagline">Integration Blueprint</span>
        <h2>Deploy AuroraDrive X12 across mission profiles</h2>
        <p>
          A modular ecosystem accelerates your path from evaluation rigs to certified production.
          Choose a deployment track and plug into our tuned control stacks, digital twin telemetry,
          and supply chain coverage.
        </p>
      </div>
      <div className={styles.grid}>
        <div className={styles.applicationGrid}>
          {applications.map((application) => (
            <article key={application.sector} className={styles.applicationCard}>
              <header>
                <span className={styles.sector}>{application.sector}</span>
                <h3>{application.highlight}</h3>
                <p>{application.compatibility}</p>
              </header>
              <ul>
                {application.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className={styles.sidebar}>
          <h3>Integration Pillars</h3>
          <div className={styles.pillars}>
            {integrationPillars.map((pillar) => (
              <div key={pillar.title} className={styles.pillar}>
                <span className="badge">{pillar.title}</span>
                <p>{pillar.detail}</p>
              </div>
            ))}
          </div>
          <div className={styles.cta}>
            <h4>Engage with Aurora Labs</h4>
            <p>
              Access simulation models (.fmu, MATLAB, Simulink), bill-of-materials, and control
              firmware through our partner portal within 48 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
