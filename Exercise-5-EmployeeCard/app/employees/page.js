import Link from "next/link";
import EmployeeCard from "../../components/EmployeeCard";

export default function Employees() {
  return (
    <main>
      <h1>Employees</h1>

      <EmployeeCard
        name="John"
        role="Frontend Developer"
        department="Engineering"
      />

      <EmployeeCard
        name="Sarah"
        role="UI Designer"
        department="Design"
      />

      <nav>
        <Link href="/">Home</Link>
      </nav>
    </main>
  );
}