"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";
import { useStyles } from "./styles/styles";

const Navbar = () => {
  const { styles } = useStyles();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="/">Moch Recruitment</Link>
      </div>

      <nav className={styles.navLinks}>
        <Link
          href="/about"
          className={pathname === "/about" ? "active" : ""}
        >
          About
        </Link>
        <Link
          href="/contact-us"
          className={pathname === "/contact-us" ? "active" : ""}
        >
          Contact Us
        </Link>
      </nav>

      <div
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <CloseOutlined /> : <MenuOutlined />}
      </div>
      {menuOpen && (
        <nav className={styles.mobileMenu}>
          <Link
            href="/about"
            className={pathname === "/about" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact-us"
            className={pathname === "/contact-us" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
