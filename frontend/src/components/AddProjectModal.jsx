import React, { useState } from 'react';

const AddProjectModal = ({ isOpen, onClose, onAddProject }) => {
    const [formData, setFormData] = useState({
        project_name: '',
        client_name: '',
        deadline: '',
        total_amount: '',
        advance_paid: '',
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        try {
            // Basic Number conversion
            const payload = {
                ...formData,
                total_amount: Number(formData.total_amount),
                advance_paid: Number(formData.advance_paid),
            };

            await onAddProject(payload);
            onClose();
            // Reset form
            setFormData({
                project_name: '',
                client_name: '',
                deadline: '',
                total_amount: '',
                advance_paid: '',
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-container slide-in">
                <div className="modal-header">
                    <h2>New Project</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                <form onSubmit={handleSubmit} className="project-form">
                    <div className="form-group">
                        <label>Project Name</label>
                        <input
                            type="text"
                            name="project_name"
                            value={formData.project_name}
                            onChange={handleChange}
                            required
                            className="input"
                        />
                    </div>

                    <div className="form-group">
                        <label>Client Name</label>
                        <input
                            type="text"
                            name="client_name"
                            value={formData.client_name}
                            onChange={handleChange}
                            required
                            className="input"
                        />
                    </div>

                    <div className="form-group">
                        <label>Deadline</label>
                        <input
                            type="date"
                            name="deadline"
                            value={formData.deadline}
                            onChange={handleChange}
                            required
                            className="input"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Total Amount</label>
                            <input
                                type="number"
                                name="total_amount"
                                value={formData.total_amount}
                                onChange={handleChange}
                                required
                                min="0"
                                className="input"
                            />
                        </div>

                        <div className="form-group">
                            <label>Advance Paid</label>
                            <input
                                type="number"
                                name="advance_paid"
                                value={formData.advance_paid}
                                onChange={handleChange}
                                required
                                min="0"
                                className="input"
                            />
                        </div>
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <div className="modal-actions">
                        <button type="button" className="btn" onClick={onClose} disabled={submitting}>Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={submitting}>
                            {submitting ? 'Creating...' : 'Create Project'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddProjectModal;
