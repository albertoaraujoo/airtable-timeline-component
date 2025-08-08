import { useState, useEffect } from 'react';
import type { TimelineItem } from '../../types/timeline';
import { formatDateToString } from '../../utils/dateUtils';
import './ItemModal.css';

interface ItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: Omit<TimelineItem, 'id'>) => void;
  item?: TimelineItem | null; // For editing existing items
}

const colors = [
  { value: '#3b82f6', label: 'Blue' },
  { value: '#10b981', label: 'Green' },
  { value: '#f59e0b', label: 'Orange' },
  { value: '#ef4444', label: 'Red' },
  { value: '#8b5cf6', label: 'Purple' },
  { value: '#06b6d4', label: 'Cyan' },
  { value: '#84cc16', label: 'Lime' },
  { value: '#f97316', label: 'Orange' },
  { value: '#ec4899', label: 'Pink' },
  { value: '#6366f1', label: 'Indigo' }
];

export default function ItemModal({ isOpen, onClose, onSave, item }: ItemModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    start: formatDateToString(new Date()),
    end: formatDateToString(new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)), // 5 days from now
    color: '#3b82f6'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset form when modal opens/closes or item changes
  useEffect(() => {
    if (isOpen) {
      if (item) {
        // Editing existing item
        setFormData({
          name: item.name,
          start: item.start,
          end: item.end,
          color: item.color || '#3b82f6'
        });
      } else {
        // Creating new item
        const today = new Date();
        const endDate = new Date(today);
        endDate.setDate(today.getDate() + 5);
        
        setFormData({
          name: '',
          start: formatDateToString(today),
          end: formatDateToString(endDate),
          color: '#3b82f6'
        });
      }
      setErrors({});
    }
  }, [isOpen, item]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.start) {
      newErrors.start = 'Start date is required';
    }
    
    if (!formData.end) {
      newErrors.end = 'End date is required';
    }
    
    if (formData.start && formData.end && new Date(formData.start) > new Date(formData.end)) {
      newErrors.end = 'End date must be after start date';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave({
        name: formData.name.trim(),
        start: formData.start,
        end: formData.end,
        color: formData.color
      });
      onClose();
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="modal-overlay" 
      onClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <div className="modal-content" role="dialog" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {item ? 'Edit Task' : 'Add New Task'}
          </h2>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
            type="button"
          >
            
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="task-name" className="form-label">
              Task Name *
            </label>
            <input
              id="task-name"
              type="text"
              className={`form-input ${errors.name ? 'form-input--error' : ''}`}
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter task name..."
              autoFocus
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="start-date" className="form-label">
                Start Date *
              </label>
              <input
                id="start-date"
                type="date"
                className={`form-input ${errors.start ? 'form-input--error' : ''}`}
                value={formData.start}
                onChange={(e) => handleInputChange('start', e.target.value)}
              />
              {errors.start && <span className="form-error">{errors.start}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="end-date" className="form-label">
                End Date *
              </label>
              <input
                id="end-date"
                type="date"
                className={`form-input ${errors.end ? 'form-input--error' : ''}`}
                value={formData.end}
                onChange={(e) => handleInputChange('end', e.target.value)}
              />
              {errors.end && <span className="form-error">{errors.end}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="task-color" className="form-label">
              Color
            </label>
            <div className="color-picker">
              {colors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  className={`color-option ${formData.color === color.value ? 'color-option--selected' : ''}`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => handleInputChange('color', color.value)}
                  title={color.label}
                  aria-label={`Select ${color.label} color`}
                />
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="button button--secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="button button--primary"
            >
              {item ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
