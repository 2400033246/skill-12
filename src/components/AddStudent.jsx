import { useState, useEffect } from "react";

function AddStudent({ onAdd, onUpdate, editStudent }) {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {
    if (editStudent) {
      setStudent(editStudent);
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (editStudent) {
      onUpdate(student);
    } else {
      onAdd(student);
    }

    setStudent({ name: "", email: "", course: "" });
  };

  return (
    <div>

      <h4>{editStudent ? "Edit Student" : "Add Student"}</h4>

      <input className="form-control mb-2"
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
      />

      <input className="form-control mb-2"
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />

      <input className="form-control mb-2"
        name="course"
        placeholder="Course"
        value={student.course}
        onChange={handleChange}
      />

      <button className="btn btn-success" onClick={handleSubmit}>
        {editStudent ? "Update Student" : "Add Student"}
      </button>

    </div>
  );
}

export default AddStudent;