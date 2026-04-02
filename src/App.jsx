import { useState } from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "John Smith", email: "john.smith@example.com", course: "Computer Science" },
    { id: 2, name: "Sarah Johnson", email: "sarah.johnson@example.com", course: "Mathematics" },
    { id: 3, name: "Michael Brown", email: "michael.brown@example.com", course: "History" }
  ]);

  const [tab, setTab] = useState("list");
  const [editStudent, setEditStudent] = useState(null);

  // ADD
  const addStudent = (student) => {
    setStudents([...students, { ...student, id: students.length + 1 }]);
    setTab("list");
  };

  // DELETE
  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  // EDIT
  const startEdit = (student) => {
    setEditStudent(student);
    setTab("add");
  };

  const updateStudent = (updated) => {
    setStudents(students.map(s => s.id === updated.id ? updated : s));
    setEditStudent(null);
    setTab("list");
  };

  return (
    <div className="container mt-4">

      <h2 className="text-center">Student Management System</h2>

      <div className="mt-3">
        <button className="btn btn-primary me-2" onClick={() => setTab("list")}>
          Student List
        </button>

        <button className="btn btn-success" onClick={() => setTab("add")}>
          Add Student
        </button>
      </div>

      <hr />

      {tab === "list" ? (
        <StudentList students={students} onDelete={deleteStudent} onEdit={startEdit} />
      ) : (
        <AddStudent onAdd={addStudent} onUpdate={updateStudent} editStudent={editStudent} />
      )}

    </div>
  );
}

export default App;