import { useState, useEffect } from 'react';

const EntityForm = ({ entity, fields, onSave, onCancel, isOpen }) => {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (entity) {
      setFormData(entity);
    } else {
      const initialData = {};
      fields.forEach(field => {
        initialData[field.key] = field.type === 'number' ? 0 : '';
      });
      setFormData(initialData);
    }
  }, [entity, fields]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{entity ? 'Edit' : 'Add'} Record</h2>
        <form onSubmit={handleSubmit}>
          {fields.map(field => (
            <div key={field.key} className="form-group">
              <label htmlFor={field.key}>{field.label}:</label>
              {field.type === 'select' ? (
                <select
                  id={field.key}
                  name={field.key}
                  value={formData[field.key] || ''}
                  onChange={handleChange}
                  required={field.required}
                >
                  <option value="">Select {field.label}</option>
                  {field.options.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || 'text'}
                  id={field.key}
                  name={field.key}
                  value={formData[field.key] || ''}
                  onChange={handleChange}
                  required={field.required}
                />
              )}
            </div>
          ))}
          <div className="form-actions">
            <button type="submit" className="save-button">Save</button>
            <button type="button" onClick={onCancel} className="cancel-button">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EntityForm;
