import { useState } from "react";

function AddStudent({ addStudent }) {
  const [name, setName] = useState("");
  const [dept, setDept] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && dept) {
      addStudent({ name, dept });
      setName("");
      setDept("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 shadow mb-4">
      <h5>Add Student</h5>

      <input
        className="form-control mb-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Department"
        value={dept}
        onChange={(e) => setDept(e.target.value)}
      />

      <button className="btn btn-primary">Add</button>
    </form>
  );
}

export default AddStudent;