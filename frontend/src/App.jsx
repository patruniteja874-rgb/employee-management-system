import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");
  const [salary, setSalary] = useState("");

  const [showModal, setShowModal] = useState(false);

  /* ---------------- FETCH ---------------- */
  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/employees");
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  /* ---------------- ADD EMPLOYEE ---------------- */
  const addEmployee = async () => {
    if (!name || !email || !position || !salary) {
      alert("Please fill all fields");
      return;
    }

    try {
      await fetch("http://localhost:5000/api/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          position,
          salary,
        }),
      });

      setName("");
      setEmail("");
      setPosition("");
      setSalary("");

      setShowModal(false);
      fetchEmployees();
    } catch (err) {
      console.log("Add error:", err);
    }
  };

  /* ---------------- DELETE EMPLOYEE ---------------- */
  const deleteEmployee = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/employees/${id}`, {
        method: "DELETE",
      });

      fetchEmployees();
    } catch (err) {
      console.log("Delete error:", err);
    }
  };

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      {/* ADD BUTTON */}
      <button onClick={() => setShowModal(true)}>
        Add Employee
      </button>

      <hr />

      {/* SEARCH */}
      <h2>Search Employee</h2>
      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <hr />

      {/* TABLE */}
      <h2>Employee List</h2>
      <h3>Total Employees: {employees.length}</h3>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees
              .filter((emp) =>
                emp.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((emp) => (
                <tr key={emp._id}>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.position}</td>
                  <td>{emp.salary}</td>
                  <td>
                    <button onClick={() => deleteEmployee(emp._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
          ) : (
            <tr>
              <td colSpan="5">No Employees Found</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add Employee</h2>

            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="text"
              placeholder="Position"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
            />

            <input
              type="number"
              placeholder="Salary"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
            />

            <br />

            <button onClick={addEmployee}>Save</button>

            <button onClick={() => setShowModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      <hr />

      <p style={{ textAlign: "center" }}>
        Employee Management System © 2026
      </p>
    </div>
  );
}

export default App;