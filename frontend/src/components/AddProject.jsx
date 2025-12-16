import { useState } from "react";

function AddProject({ onAdd }) {
  const [project, setProject] = useState({
    client_name: "",
    description: "",
    deadline: "",
    total_amount: "",
    advance_paid: "",
    status: "Ongoing",
  });

  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const total = Number(project.total_amount);
    const advance = Number(project.advance_paid);

    const newProject = {
      project_name: project.client_name, // IMPORTANT FIX
      client_name: project.client_name,
      description: project.description,
      deadline: project.deadline,
      total_amount: total,
      advance_paid: advance,
      due_amount: total - advance,
      status: project.status,
    };

    onAdd(newProject);

    setProject({
      client_name: "",
      description: "",
      deadline: "",
      total_amount: "",
      advance_paid: "",
      status: "Ongoing",
    });
  };

  return (
    <div className="card">
      <h3>Add Client Project</h3>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "15px",
        }}
      >
        <input
          type="text"
          name="client_name"
          placeholder="Client Name"
          value={project.client_name}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="deadline"
          value={project.deadline}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Project Description"
          value={project.description}
          onChange={handleChange}
          style={{ gridColumn: "1 / -1" }}
        />

        <input
          type="number"
          name="total_amount"
          placeholder="Total Amount (₹)"
          value={project.total_amount}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="advance_paid"
          placeholder="Advance Paid (₹)"
          value={project.advance_paid}
          onChange={handleChange}
          required
        />

        <select name="status" value={project.status} onChange={handleChange}>
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
          <option value="Pending Payment">Pending Payment</option>
        </select>

        <button type="submit" style={{ gridColumn: "1 / -1" }}>
          Save Client Project
        </button>
      </form>
    </div>
  );
}

export default AddProject;
