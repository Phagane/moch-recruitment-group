"use client";
import { Button, Card, Row, Col, Image } from "antd";
import {
  UsergroupAddOutlined,
  ReadOutlined,
  FileTextOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { useStyles } from "./styles";

const HomePage = () => {
  const { styles } = useStyles();

  return (
    <main>
      <section className={styles.banner}>
        <h1 className={styles.bannerText}>Welcome to Moch Recruitment</h1>
        <Link href="/about" passHref>
          <Button className={styles.bannerButton}>About Us</Button>
        </Link>
      </section>

      <section className={styles.intro}>
        <Col xs={24} md={12} className={styles.introImage}>
          <Image
            src="/img1.jpg"
            alt="Intro"
            style={{
              borderRadius: "1rem",
              width: "100%",
              maxWidth: "500px",
              maxHeight: "400px",
              objectFit: "cover",
              display: "block",
            }}
            preview={true}
          />
        </Col>
        <Col xs={24} md={12} className={styles.introText}>
          <h2>Who We Are</h2>
          <p>
            Moch Recruitment focuses, not only on bridging the gap between companies
            needing employees and individuals seeking employment. With over a decade of quality recruitment, we also focus on retaining the
            candidates we bring to you for a better tenure and growth of your
            business. Furthermore, we enhance candidate experience by treating the
            candidates with respect and professionalism throughout the recruitment
            process, fostering a positive impression of your company.
          </p>
        </Col>
      </section>


      <section className={styles.services}>
        <h2 className={styles.servicesHeading}>Our Services</h2>
        <Row gutter={[24, 24]} justify="center" wrap={true}>

          <Col xs={24} sm={12} md={6} lg={6}>
            <Card className={styles.serviceCard} variant="borderless">
              <UsergroupAddOutlined style={{ fontSize: "2.5rem", color: "#C1E8FF" }} />
              <h3>Full Cycle Recruitment</h3>
              <p>
                We manage the entire recruitment process from sourcing to onboarding,
                ensuring you hire the best talent efficiently and effectively.
              </p>
              <Link href="/about">
                <Button className={styles.button}>Learn More</Button>
              </Link>
            </Card>
          </Col>

          <Col xs={24} sm={12} md={6} lg={6}>
            <Card className={styles.serviceCard} variant="borderless">
              <ReadOutlined style={{ fontSize: "2.5rem", color: "#C1E8FF" }} />
              <h3>Learnerships / Internship / YES Programs</h3>
              <p>
                We connect young talent with structured learnerships, internships,
                and youth employment programs to build skills and work experience.
              </p>
              <Link href="/about">
                <Button className={styles.button}>Learn More</Button>
              </Link>
            </Card>
          </Col>

          <Col xs={24} sm={12} md={6} lg={6}>
            <Card className={styles.serviceCard} variant="borderless">
              <FileTextOutlined style={{ fontSize: "2.5rem", color: "#C1E8FF" }} />
              <h3>CVs Only Required (Learnerships / Internship / YES Programs)</h3>
              <p>
                Candidates only need to submit their CVs; we handle screening, shortlisting,
                and matching them with suitable employers efficiently.
              </p>
              <Link href="/about">
                <Button className={styles.button}>Learn More</Button>
              </Link>
            </Card>
          </Col>

          <Col xs={24} sm={12} md={6} lg={6}>
            <Card className={styles.serviceCard} variant="borderless">
              <TeamOutlined style={{ fontSize: "2.5rem", color: "#C1E8FF" }} />
              <h3>Permanent and Fixed-term Contract</h3>
              <p>
                We help businesses hire permanent and fixed-term contract employees efficiently, ensuring the right talent for the right role.
              </p>
              <Link href="/about">
                <Button className={styles.button}>Learn More</Button>
              </Link>
            </Card>
          </Col>

        </Row>
      </section>
    </main>
  );
};

export default HomePage;
