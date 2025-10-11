"use client";

import { FacebookFilled, TwitterCircleFilled, LinkedinFilled } from "@ant-design/icons";
import { useStyles } from "./styles/styles";
import Link from "next/link";

const Footer = () => {
  const { styles } = useStyles();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerLogo}>
          <Link href="/">Moch Recruitment</Link>
        </div>

        <div className={styles.footerLinks}>
          <Link href="/about">About</Link>
          <Link href="/contact-us">Contact Us</Link>
        </div>

        <div className={styles.socialLinks}>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FacebookFilled />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <TwitterCircleFilled />
          </a>
          <a href="https://www.linkedin.com/company/moch-group/" target="_blank" rel="noopener noreferrer">
            <LinkedinFilled />
          </a>
        </div>
      </div>

      <div className={styles.footerCopyright}>
        &copy; {new Date().getFullYear()} Moch Recruitment. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
