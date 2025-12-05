import React from "react";
import Navbar from "@/components/global/header/navbar/navbar";
import styles from "./header.module.css";

const Header = () => {

  return (
    <header className={styles.header}>
      <h1>Welcome</h1>
      <Navbar />
    </header>
  )
}

export default Header
