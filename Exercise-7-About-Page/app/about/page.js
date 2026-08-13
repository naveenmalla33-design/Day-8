import Link from "next/link";

export default function About() {
  return (
    <main>
      <h1>About WorkHub</h1>

      <p>
        WorkHub is an employee management application.
      </p>

      <p>
        It helps us manage and view employee information easily.
      </p>

      <Link href="/">Home</Link>
      <br />
      <Link href="/employees">Employees</Link>
    </main>
  );
}