import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIssues } from '../context/IssueContext';
import { useAuth } from '../context/AuthContext';
import { MapPin, Send, AlertTriangle, CloudRain, Lightbulb, Trash2, Droplets, Image as ImageIcon, X, Upload, Map as MapIcon } from 'lucide-react';
import LocationPicker from '../components/UI/LocationPicker';

const categories = [
    { id: 'Streetlight', icon: Lightbulb, label: 'Streetlight' },
    { id: 'Garbage', icon: Trash2, label: 'Garbage or Waste' },
    { id: 'Water', icon: Droplets, label: 'Water Supply' },
    { id: 'Road', icon: AlertTriangle, label: 'Road or Potholes' },
    { id: 'Drainage', icon: CloudRain, label: 'Drainage or Sewer' }
];

const ReportIssue = () => {
    const { addIssue } = useIssues();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Streetlight',
        severity: 'Medium',
        location: null,
        image: null
    });
    const [imagePreview, setImagePreview] = useState(null);
    const handleLocationSelect = useCallback((pos) => {
        setFormData(prev => ({ ...prev, location: pos }));
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title || !formData.description) return;

        addIssue({
            ...formData,
            createdBy: user.username
        });
        navigate('/issues');
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert('Image size should be less than 5MB');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
                setFormData(prev => ({ ...prev, image: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setImagePreview(null);
        setFormData(prev => ({ ...prev, image: null }));
    };

    return (
        <div className="container page-content animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Report an Issue</h1>
                <p className="page-subtitle">
                    Found a problem? Let us know. Your report helps coordinate repairs.
                </p>
            </div>

            <div className="card form-card">
                <form onSubmit={handleSubmit} className="report-form">
                    <div className="form-group">
                        <label className="input-label">Issue Title</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="e.g., Broken Streetlight on Main St"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Category</label>
                        <div className="category-grid">
                            {categories.map(cat => {
                                const Icon = cat.icon;
                                const isSelected = formData.category === cat.id;
                                return (
                                    <button
                                        type="button"
                                        key={cat.id}
                                        onClick={() => setFormData({ ...formData, category: cat.id })}
                                        className={`category-btn ${isSelected ? 'active' : ''}`}
                                    >
                                        <Icon size={20} />
                                        <span className="category-label">{cat.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="input-label">Description</label>
                        <textarea
                            className="input-field textarea-field"
                            placeholder="Describe the issue in detail..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Severity Level</label>
                        <div className="severity-selector">
                            {['Low', 'Medium', 'High'].map(level => (
                                <button
                                    key={level}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, severity: level })}
                                    className={`severity-btn ${formData.severity === level ? `active-${level.toLowerCase()}` : ''
                                        }`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="input-label">Attach Image (Optional)</label>
                        {!imagePreview ? (
                            <div className="image-upload-wrapper">
                                <label className="image-upload-label">
                                    <Upload size={24} />
                                    <span>Click to upload issue photo</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden-input"
                                    />
                                </label>
                            </div>
                        ) : (
                            <div className="image-preview-container">
                                <img src={imagePreview} alt="Issue preview" className="image-preview" />
                                <button
                                    type="button"
                                    onClick={handleRemoveImage}
                                    className="remove-image-btn"
                                    title="Remove image"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="input-label">Location (Click map to pin)</label>
                        <LocationPicker
                            onLocationSelect={handleLocationSelect}
                            initialLocation={formData.location}
                        />
                        {formData.location && (
                            <p className="mt-2 text-sm text-blue-400 flex items-center gap-1">
                                <MapPin size={14} />
                                Selected: {formData.location.lat.toFixed(4)}, {formData.location.lng.toFixed(4)}
                            </p>
                        )}
                    </div>

                    <button type="submit" className="btn btn-primary btn-block mt-4">
                        Submit Report <Send size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ReportIssue;
