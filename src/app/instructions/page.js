import styles from "./page.module.css";

export default function Instructions() {
  return (
    <div className={styles.page}>
      <main className={styles.instructionsContent}>
        <h1>Pokemon Memory Challenge: Instructions</h1>

        <p className={styles.intro}>
          Welcome to the Pokemon Memory Challenge! The game is simple: test your
          memory by clicking on every Pokemon without repeating a single one.
          Can you Memorize Em' All?
        </p>

        <section className={styles.rulesSection}>
          <h2>The Rules of the Game</h2>
          <ol>
            <li className={styles.ruleItem}>
              <strong>Objective:</strong> Click on all 15 Pokemon currently
              displayed on the board.
            </li>
            <li className={styles.ruleItem}>
              <strong>The Challenge:</strong> You can click each Pokemon only
              once.
            </li>
            <li className={styles.ruleItem}>
              <strong>Scoring:</strong> If you click a Pokemon you haven't
              clicked before, your score increases by one, and the cards are
              immediately shuffled.
            </li>
            <li className={styles.ruleItem}>
              <strong>Losing:</strong> If you click a Pokemon you have already
              clicked, you lose the round, and the game resets your score and
              level.
            </li>
          </ol>
        </section>

        <section className={styles.levelSection}>
          <h2>Levels and Progression</h2>
          <ul className={styles.levelList}>
            <li className={styles.levelItem}>
              <strong>Total Pokemon:</strong> The game features the original 151
              Pokemon.
            </li>
            <li className={styles.levelItem}>
              <strong>Level Structure:</strong> The game is structured into 15
              levels.
            </li>
            <li className={styles.levelItem}>
              <strong>Level Up:</strong> Every time your score reaches a
              multiple of 15 you successfully complete a level. The board will
              then advance to the next set of 15 Pokemon.
            </li>
          </ul>
        </section>

        <p className={styles.tip}>
          <strong>Pro Tip:</strong> Use visual memory, I find it helps to group
          pokemon by type.
        </p>
      </main>
    </div>
  );
}
