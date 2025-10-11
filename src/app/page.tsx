"use client";
import Image from "next/image";
import styles from "./page.module.css";
import Navbar from "../components/navbar/NavBar";

export default function Home() {
  return (
    <div className={styles.page}>
      <Navbar />
    </div>
  );
}
