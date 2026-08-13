import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Welcome to WorkHub</h1>

      <p className={styles.description}>
        WorkHub is an employee management application.
      </p>

      <p className={styles.description}>
        Manage employees and find team members quickly.
      </p>

      <Link href="/employees" className={styles.button}>
        View Employees
      </Link>
    </main>
  );
}