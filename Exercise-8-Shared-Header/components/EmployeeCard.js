export default function EmployeeCard({ name, role, department }) {
  return (
    <div>
      <h2>{name}</h2>

      <p>
        <strong>Role:</strong> {role}
      </p>

      <p>
        <strong>Department:</strong> {department}
      </p>
    </div>
  );
}