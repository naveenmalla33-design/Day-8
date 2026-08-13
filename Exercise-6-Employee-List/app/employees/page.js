import Link from "next/link";
import EmployeeCard from "../../components/EmployeeCard";

const employees = [
  {
    id: 1,
    name: "John",
    role: "Frontend Developer",
    department: "Engineering",
  },
  {
    id: 2,
    name: "Sarah",
    role: "UI Designer",
    department: "Design",
  },
  {
    id: 3,
    name: "David",
    role: "Backend Developer",
    department: "Engineering",
  },
];

export default function Employees() {
  return (
    <main>
      <h1>Employees</h1>

      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          name={employee.name}
          role={employee.role}
          department={employee.department}
        />
      ))}

      <Link href="/">Home</Link>
    </main>
  );
}