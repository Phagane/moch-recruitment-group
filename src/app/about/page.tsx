"use client";
import { Card, Row, Col, Image } from "antd";
import { useStyles } from "./styles/styles";

export default function AboutUs() {
  const { styles } = useStyles();

  const services = [
    {
      title: "Code Review",
      desc: `We provide comprehensive code reviews that help developers improve the quality, maintainability, and performance of their code. Our process includes:
- Identifying code smells and anti-patterns
- Suggesting best practices for architecture and design
Our goal is to empower engineering teams to write cleaner, more efficient code.`
    },
    {
      title: "Architecture Consulting",
      desc: `Our architecture consulting helps businesses design robust, scalable, and maintainable systems. We:
- Analyze existing systems for bottlenecks
- Recommend architecture improvements
- Suggest technology stack optimizations
We help ensure your systems are future-proof and aligned with your business goals.`
    },
    {
      title: "Developer Training",
      desc: `We provide hands-on workshops and training sessions for development teams. Key offerings:
- Coding best practices and design patterns
- Testing and quality assurance
- Modern frameworks and tools
- Modern frameworks and tools
Our training helps teams stay up-to-date and boost productivity and code quality.`
    }
  ];

  return (
    <main>
      <section className={styles.banner}>
        <h1 className={styles.bannerText}>About Us</h1>
        <p className={styles.bannerSubtext}>
          Learn more about who we are and what we do
        </p>
      </section>

      <section className={styles.aboutSection}>
        <Row gutter={[32, 32]} align="top" justify="center">
          <Col xs={24} md={10}>
            <div className={styles.aboutImage}>
              <Image
                src="/about2.jpg"
                alt="About Us"
                style={{ borderRadius: "1rem", width: "100%", height: "auto", display: "block" }}
                preview={true}
              />
            </div>
          </Col>
          <Col xs={24} md={14}>
            <div className={styles.aboutText}>
              <h2>About Us</h2>
              <p>
                Moch Recruitment is a forward-thinking company committed to
                delivering innovative solutions tailored to our clients needs.
                We focus on quality, professionalism, and client satisfaction.
              </p>
              <p>
                <strong>Our Mission:</strong> To empower engineering teams with
                actionable insights, guidance, and training so they can build
                scalable, maintainable, and high-quality software.
              </p>
              <p>
                <strong>Our Vision:</strong> To become a trusted partner for
                developers and organizations seeking to improve their software
                practices, productivity, and technical excellence.
              </p>
              <p>
                <strong>Our Values:</strong> Excellence, Innovation,
                Collaboration, Integrity, and Continuous Improvement.
              </p>
            </div>
          </Col>
        </Row>

      </section>

      <section className={styles.servicesDetails}>
        <h2 className={styles.servicesHeading}>Our Core Services</h2>
        <Row gutter={[32, 32]} justify="center">
          {services.map((service) => (
            <Col key={service.title} xs={24} md={8}>
              <Card className={styles.serviceCard}>
                <h3>{service.title}</h3>
                {service.desc.split("\n").map((line, idx) => {
                  if (line.startsWith("- ")) {
                    return (
                      <li key={idx} style={{ marginLeft: "1rem", listStyle: "disc" }}>
                        {line.replace("- ", "")}
                      </li>
                    );
                  }
                  return <p key={idx}>{line}</p>;
                })}
              </Card>
            </Col>
          ))}
        </Row>
      </section>
    </main>
  );
}
