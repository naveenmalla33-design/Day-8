"use client";

import { useState } from "react";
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
  {
    id: 4,
    name: "Mike",
    role: "Project Manager",
    department: "Management",
  },
  {
    id: 5,
    name: "Priya",
    role: "QA Engineer",
    department: "Testing",
  },
];

export default function Employees() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  const departments = [
    "All",
    ...new Set(employees.map((employee) => employee.department)),
  ];

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.role.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  return (
    <main>
      <h1>Employees</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <p>
        Showing <strong>{filteredEmployees.length}</strong> employee
        {filteredEmployees.length !== 1 ? "s" : ""}
      </p>

      {filteredEmployees.length === 0 ? (
        <p>No results found.</p>
      ) : (
        <div className="employee-list">
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              name={employee.name}
              role={employee.role}
              department={employee.department}
            />
          ))}
        </div>
      )}
    </main>
  );
}