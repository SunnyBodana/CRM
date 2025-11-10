import { useState } from 'react';
import EntityList from './EntityList';
import EntityForm from './EntityForm';
import { dummyData } from '../data/dummyData';

const Activities = () => {
  const [activities, setActivities] = useState(dummyData.activities);
  const [contacts] = useState(dummyData.contacts);
  const [deals] = useState(dummyData.deals);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);

  const columns = [
    { key: 'type', label: 'Type' },
    { key: 'subject', label: 'Subject' },
    { key: 'date', label: 'Date' },
    { key: 'notes', label: 'Notes' },
  ];

  const fields = [
    { key: 'type', label: 'Type', type: 'select', options: [
      { value: 'Call', label: 'Call' },
      { value: 'Email', label: 'Email' },
      { value: 'Meeting', label: 'Meeting' },
      { value: 'Task', label: 'Task' },
      { value: 'Note', label: 'Note' },
    ], required: true },
    { key: 'subject', label: 'Subject', type: 'text', required: true },
    { key: 'date', label: 'Date', type: 'date', required: true },
    { key: 'contactId', label: 'Contact', type: 'select', options: contacts.map(con => ({ value: con.id, label: `${con.firstName} ${con.lastName}` })) },
    { key: 'dealId', label: 'Deal', type: 'select', options: deals.map(deal => ({ value: deal.id, label: deal.name })) },
    { key: 'notes', label: 'Notes', type: 'textarea' },
  ];

  const handleAdd = () => {
    setEditingActivity(null);
    setIsFormOpen(true);
  };

  const handleEdit = (activity) => {
    setEditingActivity(activity);
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    setActivities(activities.filter(activity => activity.id !== id));
  };

  const handleSave = (formData) => {
    if (editingActivity) {
      setActivities(activities.map(activity => activity.id === editingActivity.id ? { ...formData, id: editingActivity.id } : activity));
    } else {
      const newActivity = { ...formData, id: Math.max(...activities.map(a => a.id)) + 1 };
      setActivities([...activities, newActivity]);
    }
    setIsFormOpen(false);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
  };

  return (
    <div className="activities">
      <h1>Activities</h1>
      <EntityList
        data={activities}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
      />
      <EntityForm
        entity={editingActivity}
        fields={fields}
        onSave={handleSave}
        onCancel={handleCancel}
        isOpen={isFormOpen}
      />
    </div>
  );
};

export default Activities;
