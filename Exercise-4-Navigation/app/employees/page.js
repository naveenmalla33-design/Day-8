import Link from "next/link";

export default function Employees() {
  return (
    <main>
      <h1>Employees</h1>
      <p>Welcome to the WorkHub employee directory.</p>

      <nav>
        <Link href="/">Home</Link>
      </nav>
    </main>
  );
}