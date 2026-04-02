
function StudentList({ students, onDelete, onEdit }) {

  return (
    <div>

      <h4>Student List</h4>

      <table className="table table-bordered mt-3">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>
                <button className="btn btn-primary btn-sm me-2"
                  onClick={() => onEdit(s)}>
                  Edit
                </button>

                <button className="btn btn-danger btn-sm"
                  onClick={() => onDelete(s.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default StudentList;