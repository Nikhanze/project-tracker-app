const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Fetch all projects
 * GET /projects
 */
export async function fetchProjects() {
  const response = await fetch(`${API_URL}/projects`);
  if (!response.ok) {
    throw new Error('Failed to fetch projects');
  }
  return response.json();
}

/**
 * Create a new project
 * POST /projects
 */
export async function createProject(projectData) {
  const response = await fetch(`${API_URL}/projects`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(projectData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create project');
  }

  return response.json();
}

/**
 * Update project status
 * PATCH /projects/:id/status
 */
export async function updateProjectStatus(id, status) {
  const response = await fetch(`${API_URL}/projects/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to update status');
  }

  return response.json();
}

/**
 * Update project payment (advance paid)
 * PATCH /projects/:id/payment
 */
export async function updateProjectPayment(id, advance_paid) {
  const response = await fetch(`${API_URL}/projects/${id}/payment`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ advance_paid }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to update payment');
  }

  return response.json();
}
