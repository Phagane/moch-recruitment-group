"use client";
import { Button, Card, Row, Col, Image } from "antd";
import {
  AppstoreOutlined,
  CodeOutlined,
  CustomerServiceOutlined,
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
            At Moch Recruitment, we provide top-quality code analysis, best
            practices, and consulting services to help developers build clean,
            scalable, and maintainable applications. Our mission is to empower
            engineering teams to deliver high-quality software faster.
          </p>
        </Col>
      </section>


      <section className={styles.services}>
        <h2 className={styles.servicesHeading}>Our Services</h2>
        <Row gutter={[24, 24]} justify="center">
          <Col xs={24} md={8}>
            <Card className={styles.serviceCard} variant={"borderless"}>
              <CodeOutlined style={{ fontSize: "2.5rem", color: "#C1E8FF" }} />
              <h3>Code Review</h3>
              <p>
                Get detailed, actionable feedback on your code to improve
                quality, readability, and performance.
              </p>
              <Button className={styles.button}>Learn More</Button>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className={styles.serviceCard} variant={"borderless"}>
              <AppstoreOutlined
                style={{ fontSize: "2.5rem", color: "#C1E8FF" }}
              />
              <h3>Architecture Consulting</h3>
              <p>
                We help you design scalable and maintainable system
                architectures tailored to your business needs.
              </p>
              <Button className={styles.button}>Learn More</Button>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card className={styles.serviceCard} variant={"borderless"}>
              <CustomerServiceOutlined
                style={{ fontSize: "2.5rem", color: "#C1E8FF" }}
              />
              <h3>Developer Training</h3>
              <p>
                Upskill your team with expert-led workshops on coding best
                practices, testing, and modern frameworks.
              </p>
              <Button className={styles.button}>Learn More</Button>
            </Card>
          </Col>
        </Row>
      </section>
    </main>
  );
};

export default HomePage;
