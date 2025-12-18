import React from 'react';
import ProjectCard from './ProjectCard';

const ProjectList = ({ projects, onStatusChange, onPaymentUpdate }) => {
    if (!projects || projects.length === 0) {
        return (
            <div className="empty-state">
                <p>No projects found.</p>
            </div>
        );
    }

    return (
        <div className="project-grid">
            {projects.map((project) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    onStatusChange={onStatusChange}
                    onPaymentUpdate={onPaymentUpdate}
                />
            ))}
        </div>
    );
};

export default ProjectList;
