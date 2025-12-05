import React from "react";
import Link from "next/link";
import styles from "./navbar.module.css";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <Link className={styles.navLink} href="/">
        Home
      </Link>
      <Link className={styles.navLink} href="/instructions">
        Instructions
      </Link>
      <Link className={styles.navLink} href="/poke-game">
        Pokemon Game
      </Link>
      <Link className={styles.navLink} href="/high-scores">
        High Scores
      </Link>
    </nav>
  );
};

export default Navbar;
