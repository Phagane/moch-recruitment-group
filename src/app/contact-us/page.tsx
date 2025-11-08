"use client";
import { useState } from "react";
import { Form, Input, Button, Select, Alert, Spin } from "antd";
import { useStyles } from "./styles/styles";
import { sendContactEmail, IEmailData } from "@/utils/email-service/sendContacEmail";

const { TextArea } = Input;

const ContactUs = () => {
  const { styles } = useStyles();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [form] = Form.useForm<IEmailData>();

  const handleSubmit = async (values: IEmailData) => {
    setLoading(true);
    setSuccess(false);
    setError(false);

    const response = await sendContactEmail(values);

    setLoading(false);

    if (response.success) {
      setSuccess(true);
      form.resetFields();
    } else {
      setError(true);
    }
  };

  return (
    <main style={{ position: "relative" }}>
      {loading && (
        <div className={styles.spinner}>
          <Spin size="large" tip="Sending your message..." />
        </div>
      )}

      <section className={styles.banner}>
        <h1 className={styles.bannerText}>Contact Us</h1>
        <p className={styles.bannerSubtext}>
          Get in touch with us for inquiries or to learn more about our services
        </p>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.contactFormWrapper}>
          <h2 className={styles.contactHeading}>Send Us a Message</h2>

          {success && (
            <Alert
              type="success"
              message="Your message has been sent successfully!"
              style={{ marginBottom: "1.5rem" }}
              showIcon
            />
          )}
          {error && (
            <Alert
              type="error"
              message="Failed to send message. Please try again."
              style={{ marginBottom: "1.5rem" }}
              showIcon
            />
          )}

          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              label="Your Name"
              name="name"
              className={styles.formItem}
              rules={[{ required: true, message: "Please enter your name" }]}
            >
              <Input placeholder="Enter your full name" />
            </Form.Item>

            <Form.Item
              label="Your Email"
              name="email"
              className={styles.formItem}
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Please enter a valid email" },
              ]}
            >
              <Input placeholder="Enter your email address" />
            </Form.Item>

            <Form.Item
              label="Subject"
              name="subject"
              className={styles.formItem}
              rules={[{ required: true, message: "Please enter a subject" }]}
            >
              <Input placeholder="Enter the subject" />
            </Form.Item>

            <Form.Item
              label="Message"
              name="message"
              className={styles.formItem}
              rules={[{ required: true, message: "Please enter your message" }]}
            >
              <TextArea rows={5} placeholder="Write your message here..." />
            </Form.Item>

            <Form.Item
              label="Interested Service"
              name="service"
              className={styles.formItem}
              rules={[{ required: true, message: "Please select a service" }]}
            >
              <Select placeholder="Select a service">
                <Select.Option value="Full Cycle Recruitment">Full Cycle Recruitment</Select.Option>
                <Select.Option value="Learnerships / Internship / YES Programs">Learnerships / Internship / YES Programs</Select.Option>
                <Select.Option value="CVs Only Required(Learnerships / Internship / YES Programs)">CVs Only Required(Learnerships / Internship / YES Programs)</Select.Option>
                <Select.Option value="Permanent and Fixed-term Contract">Permanent and Fixed-term Contract</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item>
              <Button
                htmlType="submit"
                className={styles.submitButton}
              >
                Submit
              </Button>
            </Form.Item>
          </Form>
        </div>
      </section>
    </main>
  );
};

export default ContactUs;
