import { useEffect, useState } from "react";
import AddProject from "../components/AddProject";
import { getProjects, addProject } from "../services/api";

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);

  // Load projects when page opens
  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await getProjects();
      console.log("Fetched projects:", res.data);
      setProjects(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const handleAddProject = async (project) => {
    console.log("Dashboard received project:", project);

    try {
      const res = await addProject(project);
      console.log("Backend response:", res.data);

      setShowAddForm(false);
      loadProjects();
    } catch (err) {
      console.error("POST failed:", err);
    }
  };

  const totalClients = projects.length;
  const totalAmount = projects.reduce(
    (sum, p) => sum + Number(p.total_amount || 0),
    0
  );
  const totalDue = projects.reduce(
    (sum, p) => sum + Number(p.due_amount || 0),
    0
  );

  return (
    <div className="container">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <h2>Project Dashboard</h2>
          <p>
            Track how many clients you have worked with, how much you have
            charged, and project deadlines.
          </p>
        </div>

        <button onClick={() => setShowAddForm(true)}>+ Add Project</button>
      </div>

      {/* Summary Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <div className="card">
          <h3>Total Clients</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {totalClients}
          </p>
        </div>

        <div className="card">
          <h3>Total Amount Charged</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "green" }}>
            ₹{totalAmount}
          </p>
        </div>

        <div className="card">
          <h3>Total Due Amount</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "red" }}>
            ₹{totalDue}
          </p>
        </div>
      </div>

      {/* Add Project Form */}
      {showAddForm && (
        <div style={{ marginTop: "30px" }}>
          <AddProject onAdd={handleAddProject} />
        </div>
      )}

      {/* Projects Table */}
      <h3 style={{ marginTop: "30px" }}>Client Projects</h3>

      {projects.length === 0 ? (
        <p>No client projects added yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Description</th>
              <th>Due Date</th>
              <th>Total</th>
              <th>Advance</th>
              <th>Due</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td>{p.client_name}</td>
                <td>{p.description}</td>
                <td>{p.deadline}</td>
                <td>₹{p.total_amount}</td>
                <td>₹{p.advance_paid}</td>
                <td>₹{p.due_amount}</td>
                <td>{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Dashboard;
