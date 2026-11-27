import React, { useState } from "react";
import "./app.css";

function App() {
  const [input, setInput] = useState("");
  const [presentStudents, setPresentStudents] = useState([]);
  const [absentStudents, setAbsentStudents] = useState([]);
  const [error, setError] = useState("");

  function generateLists() {
    try {
      const students = JSON.parse(input);

      if (!Array.isArray(students)) {
        setError("Please enter a valid array.");
        setPresentStudents([]);
        setAbsentStudents([]);
        return;
      }

      const present = students.filter(
        (student) => student.status === "present",
      );

      const absent = students.filter((student) => student.status !== "present");

      setPresentStudents(present);
      setAbsentStudents(absent);

      setError("");
    } catch (error) {
      setError("Invalid JSON format. Please check your input.");

      setPresentStudents([]);
      setAbsentStudents([]);
    }
  }

  function copyPresent() {
    const text = presentStudents
      .map((student) => `${student.full_name} - ${student.roll_number}`)
      .join("\n");

    navigator.clipboard.writeText(text);
  }

  function copyAbsent() {
    const text = absentStudents
      .map((student) => `${student.full_name} - ${student.roll_number}`)
      .join("\n");

    navigator.clipboard.writeText(text);
  }

  return (
    <div className="container">
      <h1>Student Attendance</h1>

      <p className="subtitle">Manage and organize your classroom attendance.</p>

      {/* Input Section */}

      <div className="input-section">
        <h3>Paste Student Data (JSON)</h3>

        <textarea
          placeholder="Paste your student JSON array here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              generateLists();
            }
          }}
          rows="12"
        />

        <button className="generate-btn" onClick={generateLists}>
          Generate Lists
        </button>

        {error && <p className="error">{error}</p>}
      </div>

      {/* Students Lists */}

      <div className="lists-container">
        {/* Present Students */}

        <div className="student-section present-section">
          <div className="section-header">
            <h2>Present Students ({presentStudents.length})</h2>

            <button className="copy-btn" onClick={copyPresent}>
              Copy List
            </button>
          </div>

          {presentStudents.length === 0 && (
            <p className="empty-message">No present students found.</p>
          )}

          {presentStudents.map((student, index) => (
            <div className="student-card" key={student._id || index}>
              <p>
                <b>Name:</b> {student.full_name}
              </p>

              <p>
                <b>Roll Number:</b> {student.roll_number}
              </p>
            </div>
          ))}
        </div>

        {/* Absent Students */}

        <div className="student-section absent-section">
          <div className="section-header">
            <h2>Absent Students ({absentStudents.length})</h2>

            <button className="copy-btn" onClick={copyAbsent}>
              Copy List
            </button>
          </div>

          {absentStudents.length === 0 && (
            <p className="empty-message">No absent students found.</p>
          )}

          {absentStudents.map((student, index) => (
            <div className="student-card" key={student._id || index}>
              <p>
                <b>Name:</b> {student.full_name}
              </p>

              <p>
                <b>Roll Number:</b> {student.roll_number}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
