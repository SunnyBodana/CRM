import { useState } from 'react';
import EntityList from './EntityList';
import EntityForm from './EntityForm';
import { dummyData } from '../data/dummyData';

const Contacts = () => {
  const [contacts, setContacts] = useState(dummyData.contacts);
  const [accounts] = useState(dummyData.accounts);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  const columns = [
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'role', label: 'Role' },
  ];


  
  const fields = [
    { key: 'firstName', label: 'First Name', type: 'text', required: true },
    { key: 'lastName', label: 'Last Name', type: 'text', required: true },
    { key: 'email', label: 'Email', type: 'email', required: true },
    { key: 'phone', label: 'Phone', type: 'tel' },
    { key: 'accountId', label: 'Account', type: 'select', options: accounts.map(acc => ({ value: acc.id, label: acc.name })) },
    { key: 'role', label: 'Role', type: 'text' },
  ];

  const handleAdd = () => {
    setEditingContact(null);
    setIsFormOpen(true);
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id));
  };

  const handleSave = (formData) => {
    if (editingContact) {
      setContacts(contacts.map(contact => contact.id === editingContact.id ? { ...formData, id: editingContact.id } : contact));
    } else {
      const newContact = { ...formData, id: Math.max(...contacts.map(c => c.id)) + 1 };
      setContacts([...contacts, newContact]);
    }
    setIsFormOpen(false);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
  };

  return (
    <div className="contacts">
      <h1>Contacts</h1>
      <EntityList
        data={contacts}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
      />
      <EntityForm
        entity={editingContact}
        fields={fields}
        onSave={handleSave}
        onCancel={handleCancel}
        isOpen={isFormOpen}
      />
    </div>
  );
};

export default Contacts;
