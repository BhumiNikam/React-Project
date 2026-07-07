import React, { useState } from "react";
import "./App.css";

const Student = () => {
  const [allstudents, setAllstudents] = useState([]);

  const [students, setStudents] = useState({
    roll: "",
    name: "",
    math: "",
    science: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudents({
      ...students,
      [name]: name==="name"?value:Number(value),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllstudents([...allstudents, students]);

    setStudents({
      roll: "",
      name: "",
      math: "",
      science: "",
    });
  };

  return (
    <div>
      <center>
        <h1>Welcome to App</h1>
        <h3>Student Form</h3>

        <form onSubmit={handleSubmit}>
          Enter Roll :
          <input
            type="text"
            name="roll"
            value={students.roll}
            onChange={handleChange}
            required
          />
          <br />
          <br />

          Enter Name :
          <input
            type="text"
            name="name"
            value={students.name}
            onChange={handleChange}
            required
          />
          <br />
          <br />

          Enter Math Marks :
          <input
            type="number"
            name="math"
            value={students.math}
            onChange={handleChange}
            required
          />
          <br />
          <br />

          Enter Science Marks :
          <input
            type="number"
            name="science"
            value={students.science}
            onChange={handleChange}
            required
          />
          <br />
          <br />

          <button type="submit">Submit</button>
        </form>

        <hr />

        <h2>Student Details</h2>

        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Roll</th>
              <th>Name</th>
              <th>Math</th>
              <th>Science</th>
              <th>Total</th>
              <th>Percentage</th>
            </tr>
          </thead>

          <tbody>
            {allstudents.map((student,roll) => (
              <tr key={roll}>
                <td>{student.roll}</td>
                <td>{student.name}</td>
                <td>{student.math}</td>
                <td>{student.science}</td>
                <td>{student.math+student.science}</td>
                <td>{((student.math+student.science)/200*100).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </center>
    </div>
  );
};

export default Student;