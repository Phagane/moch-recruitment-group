"use client";
import { useState } from "react";
import Link from "next/link";
import { Drawer, Button } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { useStyles } from "./styles/styles";


const Navbar = () => {
  const { styles } = useStyles();
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="/">Moch Recruitment</Link>
      </div>

      <nav className={styles.navLinks}>
        <Link href="/" className={styles.navItem}>
          Home
        </Link>
        <Link href="/about" className={styles.navItem}>
          About Us
        </Link>
        <Link href="/contact-us" className={styles.navItem}>
          Contact Us
        </Link>
      </nav>

      <Button
        type="text"
        icon={<MenuOutlined />}
        className={styles.menuButton}
        onClick={() => setOpen(true)}
      />

      <Drawer
        placement="right"
        open={open}
        onClose={() => setOpen(false)}
        width="16rem"
      >
        <div className={styles.drawerLinks}>
          <Link href="/" onClick={() => setOpen(false)} className={styles.navItem}>
            Home
          </Link>
          <Link href="/about" onClick={() => setOpen(false)} className={styles.navItem}>
            About Us
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)} className={styles.navItem}>
            Contact Us
          </Link>
        </div>
      </Drawer>
    </header>
  );
};

export default Navbar;