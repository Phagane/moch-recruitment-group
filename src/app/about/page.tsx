"use client";
import { Card, Row, Col, Image } from "antd";
import { useStyles } from "./styles/styles";
import {
  TeamOutlined,
  UsergroupAddOutlined,
  FileTextOutlined,
  SmileOutlined,
} from "@ant-design/icons"

export default function AboutUs() {
  const { styles } = useStyles();


  const team = [
    {
      name: "Tumelo Mochichila",
      position: "Founder & CEO",
      description:
        "Michael connects top talent with leading companies, driving successful partnerships built on trust and expertise.",
      image: "/image1.jpeg",
    },
    {
      name: "Piet Mogale",
      position: "Chief Operator Officer",
      description:
        "Sarah leads our technical vision and ensures that our engineering solutions remain innovative, scalable, and reliable.",
      image: "/image2.jpeg",
    },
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
                style={{
                  borderRadius: "1rem",
                  width: "100%",
                  height: "auto",
                  display: "block",
                }}
                preview={true}
              />
            </div>
          </Col>
          <Col xs={24} md={14}>
            <div className={styles.aboutText}>
              <h2>About Us</h2>
              <p>
                We are a 100% Black ownedentity providing innovative and cost-effective solutions for businesses of all sizes.
                offering end to end recruitment solutions (Permanent, Contract, Internships and Learnerships and/YES programs).
              </p>
              <p>
                <strong>Work-Life Balance:</strong> We focus on hiring practices that prioritize employee well-being and by
                offering flexible work arrangements and support for HR and industrial relations best practices.
              </p>
              <p>
                <strong>Our Contribution to Career Growth and Learning:</strong> We providing guidance, feedback, and
                access to opportunities, essentially serving as a bridge between candidates and employers.
              </p>
              <p>
                <strong>How do we address Social challenges:</strong> By actively promoting diversity and inclusion, fostering
                skills development, and creating employment opportunities in underserved areas. Help
                address youth unemployment and provide training to marginalized communities, creating
                income and opportunities.
              </p>
            </div>
          </Col>
        </Row>
      </section>

      <section className={styles.servicesDetails}>
        <h2 className={styles.servicesHeading}>Our Core Services</h2>
        <Row gutter={[24, 24]} justify="center" wrap={true}>
          <Col xs={24} sm={12} md={6} lg={6}>
            <Card className={styles.serviceCard} hoverable>
              <TeamOutlined style={{ fontSize: "2.5rem", color: "#052659" }} />
              <h3>Full Cycle Recruitment</h3>
              <p>
                We handle the entire recruitment process end-to-end, from sourcing
                and screening candidates to final placement. Our approach ensures
                the right talent is matched to the right role efficiently, reducing
                time-to-hire and improving employee retention.
              </p>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6} lg={6}>
            <Card className={styles.serviceCard} hoverable>
              <UsergroupAddOutlined style={{ fontSize: "2.5rem", color: "#052659" }} />
              <h3>Learnerships / Internship / YES Programs</h3>
              <p>
                We facilitate structured learning programs for students and young
                professionals, bridging the gap between education and employment.
                Our programs provide hands-on experience, mentorship, and career
                readiness to help participants excel in the workplace.
              </p>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6} lg={6}>
            <Card className={styles.serviceCard} hoverable>
              <FileTextOutlined style={{ fontSize: "2.5rem", color: "#052659" }} />
              <h3>CVs Only Required</h3>
              <p>
                For companies seeking candidates quickly, we provide qualified
                CVs for learnerships, internships, and YES programs. This allows
                organizations to select suitable candidates efficiently, saving
                time while ensuring a high-quality talent pool.
              </p>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6} lg={6}>
            <Card className={styles.serviceCard} hoverable>
              <SmileOutlined style={{ fontSize: "2.5rem", color: "#052659" }} />
              <h3>Permanent and Fixed-term Contract</h3>
              <p>
                We provide end-to-end recruitment for permanent and fixed-term contracts, sourcing and
                screening candidates to match your needs. This service ensures the right talent is placed
                quickly, reduces hiring time, and supports both long-term growth and project-specific requirements.
              </p>
            </Card>
          </Col>
        </Row>
      </section>

      <section className={styles.teamSection}>
        <h2 className={styles.teamHeading}>Meet Our Team</h2>
        <Row gutter={[32, 32]} justify="center">
          {team.map((member) => (
            <Col key={member.name} xs={24} sm={12} md={8}>
              <Card className={styles.teamCard} hoverable>
                <div className={styles.imageWrapper}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    preview={true}
                    className={styles.teamImage}
                  />
                </div>
                <h3>{member.name}</h3>
                <p className={styles.teamPosition}>{member.position}</p>
                {/* <p className={styles.teamDescription}>{member.description}</p> */}
              </Card>
            </Col>
          ))}
        </Row>
      </section>
    </main>
  );
}
