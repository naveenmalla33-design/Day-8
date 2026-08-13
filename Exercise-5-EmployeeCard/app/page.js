import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Welcome to WorkHub</h1>
      <p>This is the home page of our employee management app.</p>

      <nav>
        <Link href="/employees">Employees</Link>
      </nav>
    </main>
  );
}