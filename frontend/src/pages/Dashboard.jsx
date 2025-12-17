import React, { useState, useEffect } from 'react';
import AppLayout from '../layout/AppLayout';
import ProjectList from '../components/ProjectList';
import AddProjectModal from '../components/AddProjectModal';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { fetchProjects, createProject, updateProjectStatus } from '../services/api';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load Data
  const loadData = async () => {
    try {
      setLoading(true);
      const data = await fetchProjects();
      setProjects(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to load projects. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Handlers
  const handleAddProject = async (projectData) => {
    try {
      await createProject(projectData);
      // Refresh to get server-generated fields (id, dates)
      loadData();
    } catch (err) {
      console.error(err);
      throw err; // Re-throw for Modal to handle error display
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await updateProjectStatus(id, newStatus);
      if (response.success) {
        // Optimistic / Local update using server response
        setProjects((prev) =>
          prev.map((p) =>
            p.id === id
              ? { ...p, status: newStatus, delivered_at: response.delivered_at || p.delivered_at }
              : p
          )
        );
      }
    } catch (err) {
      console.error(err);
      throw err; // Propagate to ProjectCard
    }
  };

  // derived state for UI
  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    return p.status === filter;
  });

  // Summary Stats (Presentation Aggregates)
  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === 'completed').length;
  // due_amount is computed by backend, we just sum it up
  const totalDueAmount = projects.reduce((sum, p) => sum + (p.due_amount || 0), 0);

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <AppLayout currentFilter={filter} onFilterChange={setFilter}>
      <div className="summary-grid">
        <div className="summary-card">
          <div className="summary-label">Total Projects</div>
          <div className="summary-value">{totalProjects}</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">Due Amount</div>
          <div className="summary-value">{formatCurrency(totalDueAmount)}</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">Completed</div>
          <div className="summary-value">{completedProjects}</div>
        </div>
      </div>

      <h2>
        {filter === 'all' ? 'All Projects' : filter.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
      </h2>

      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <div className="error-message">{error}</div>
      ) : (
        <ProjectList
          projects={filteredProjects}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* FAB */}
      <button
        className="fab"
        onClick={() => setIsModalOpen(true)}
        aria-label="Add Project"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </button>

      <AddProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddProject={handleAddProject}
      />
    </AppLayout>
  );
};

export default Dashboard;
