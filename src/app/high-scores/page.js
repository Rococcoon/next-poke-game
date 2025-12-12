import styles from "./page.module.css";
import HighScores from "@/components/HighScores/HighScores";

export default function HighScoresPage() {
  return (
    <div className={styles.page}>
      <main>
        <HighScores />
      </main>
    </div>
  );
}
