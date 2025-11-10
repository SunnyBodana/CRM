import { useState } from 'react';
import EntityList from './EntityList';
import EntityForm from './EntityForm';
import { dummyData } from '../data/dummyData';

const Leads = () => {
  const [leads, setLeads] = useState(dummyData.leads);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'source', label: 'Source' },
    { key: 'score', label: 'Score' },
    { key: 'status', label: 'Status' },
  ];

  const fields = [
    { key: 'name', label: 'Name', type: 'text', required: true },
    { key: 'email', label: 'Email', type: 'email', required: true },
    { key: 'phone', label: 'Phone', type: 'tel' },
    { key: 'source', label: 'Source', type: 'text' },
    { key: 'score', label: 'Score', type: 'number' },
    { key: 'status', label: 'Status', type: 'select', options: [
      { value: 'New', label: 'New' },
      { value: 'Contacted', label: 'Contacted' },
      { value: 'Qualified', label: 'Qualified' },
      { value: 'Proposal', label: 'Proposal' },
      { value: 'Lost', label: 'Lost' },
    ]},
  ];

  const handleAdd = () => {
    setEditingLead(null);
    setIsFormOpen(true);
  };

  const handleEdit = (lead) => {
    setEditingLead(lead);
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    setLeads(leads.filter(lead => lead.id !== id));
  };

  const handleSave = (formData) => {
    if (editingLead) {
      setLeads(leads.map(lead => lead.id === editingLead.id ? { ...formData, id: editingLead.id } : lead));
    } else {
      const newLead = { ...formData, id: Math.max(...leads.map(l => l.id)) + 1 };
      setLeads([...leads, newLead]);
    }
    setIsFormOpen(false);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
  };

  return (
    <div className="leads">
      <h1>Leads</h1>
      <EntityList
        data={leads}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
      />
      <EntityForm
        entity={editingLead}
        fields={fields}
        onSave={handleSave}
        onCancel={handleCancel}
        isOpen={isFormOpen}
      />
    </div>
  );
};

export default Leads;
