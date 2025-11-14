import styles from "./FAQSection.module.css";

const faqs = [
  {
    question: "What makes AuroraDrive X12 the best BLDC motor in its class?",
    answer:
      "It blends axial-flux geometry, smart FOC control, and liquid micro-channel cooling. The result is industry-leading power density, 96.4% peak efficiency, and sub-70 dBA acoustic levels under sustained load."
  },
  {
    question: "How quickly can we integrate the control stack?",
    answer:
      "The SDK exposes REST, WebSocket, and gRPC interfaces, with reference integrations for ROS2 and AUTOSAR Adaptive. Typical HIL validation is completed within 6 weeks."
  },
  {
    question: "Is the motor configurable for different voltage platforms?",
    answer:
      "Yes. Modular stator windings and inverter firmware allow 400 V, 750 V, and 920 V variants. Field weakening tables auto-adapt to each voltage class."
  },
  {
    question: "What does lifecycle support look like post-deployment?",
    answer:
      "Digital twins track thermal, vibration, and efficiency signatures. Predictive analytics trigger maintenance windows, while OTA updates deliver firmware refinements in under 90 seconds."
  }
];

export function FAQSection() {
  return (
    <section className={`section glass ${styles.wrapper}`}>
      <div className={styles.header}>
        <span className="tagline">FAQ</span>
        <h2>Quick answers for decision makers</h2>
      </div>
      <div className={styles.grid}>
        {faqs.map((faq) => (
          <article key={faq.question} className={styles.card}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
