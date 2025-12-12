// @ts-check

"use client";

import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.homeContent}>
        <h1>Gotta Click 'Em All!</h1>

        <p className={styles.tagline}>
          A retro memory challenge featuring the original 151 Pokémon.
        </p>

        <section className={styles.gameSummary}>
          <h2>How to Play</h2>
          <p>
            Test your memory by clicking 15 unique Pokémon per level. If you
            click a Pokémon twice, the game resets!
          </p>
          <Link href="/instructions" className={styles.linkButtonSecondary}>
            View the Rules
          </Link>
        </section>

        <Link href="/poke-game" className={styles.linkButtonPrimary}>
          Start the Game!
        </Link>
      </main>
    </div>
  );
}
