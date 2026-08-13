import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Welcome to WorkHub</h1>

      <p className={styles.description}>
        This is the home page of our employee management app.
      </p>

      <Link href="/employees" className={styles.button}>
        View Employees
      </Link>
    </main>
  );
}