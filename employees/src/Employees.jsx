import React, { useState } from "react";
import "./App.css";

const Employees = () => {
  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    role: "",
    grossSalary: "",
    pf: "",
    insurance: "",
  });

  const [allEmployees, setAllEmployees] = useState([]);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllEmployees([...allEmployees, employee]);

    setEmployee({
      id: "",
      name: "",
      role: "",
      grossSalary: "",
      pf: "",
      insurance: "",
    });
  };

  return (
    <div>
      <center>
        <h1>Welcome to App</h1>
        <h3>Employee Form</h3>

        <form onSubmit={handleSubmit}>
          Enter Id :
          <input
            type="text"
            name="id"
            value={employee.id}
            onChange={handleChange}
            required
          />
          <br /><br />

          Enter Name :
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            required
          />
          <br /><br />

          Enter Role :
          <input
            type="text"
            name="role"
            value={employee.role}
            onChange={handleChange}
            required
          />
          <br /><br />

          Enter Gross Salary :
          <input
            type="number"
            name="grossSalary"
            value={employee.grossSalary}
            onChange={handleChange}
            required
          />
          <br /><br />

          Enter PF :
          <input
            type="number"
            name="pf"
            value={employee.pf}
            onChange={handleChange}
            required
          />
          <br /><br />

          Enter Insurance :
          <input
            type="number"
            name="insurance"
            value={employee.insurance}
            onChange={handleChange}
            required
          />
          <br /><br />

          <button type="submit">Submit</button>
        </form>

        <hr />

        <h2>Employee Details</h2>

        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Role</th>
              <th>Gross Salary</th>
              <th>PF</th>
              <th>Insurance</th>
              <th>In Hand Salary</th>
            </tr>
          </thead>

          <tbody>
            {allEmployees.map((emp, index) => (
              <tr key={index}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.grossSalary}</td>
                <td>{emp.pf}</td>
                <td>{emp.insurance}</td>
                <td>
                  {(emp.grossSalary) - (emp.pf) -(emp.insurance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </center>
    </div>
  );
};

export default Employees;