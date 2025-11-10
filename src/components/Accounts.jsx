import { useState } from 'react';
import EntityList from './EntityList';
import EntityForm from './EntityForm';
import { dummyData } from '../data/dummyData';

const Accounts = () => {
  const [accounts, setAccounts] = useState(dummyData.account);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'industry', label: 'Industry' },
    { key: 'website', label: 'Website' },
    { key: 'revenue', label: 'Revenue' },
    { key: 'employees', label: 'Employees' },
  ];

  const fields = [
    { key: 'name', label: 'Name', type: 'text', required: true },
    { key: 'industry', label: 'Industry', type: 'text' },
    { key: 'website', label: 'Website', type: 'url' },
    { key: 'revenue', label: 'Revenue', type: 'number' },
    { key: 'employees', label: 'Employees', type: 'number' },
  ];

  const handleAdd = () => {
    setEditingAccount(null);
    setIsFormOpen(true);
  };

  const handleEdit = (account) => {
    setEditingAccount(account);
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    setAccounts(accounts.filter(account => account.id !== id));
  };

  const handleSave = (formData) => {
    if (editingAccount) {
      setAccounts(accounts.map(account => account.id === editingAccount.id ? { ...formData, id: editingAccount.id } : account));
    } else {
      const newAccount = { ...formData, id: Math.max(...accounts.map(a => a.id)) + 1 };
      setAccounts([...accounts, newAccount]);
    }
    setIsFormOpen(false);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
  };

  return (
    <div className="accounts">
      <h1>Accounts</h1>
      <EntityList
        data={accounts}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
      />
      <EntityForm
        entity={editingAccount}
        fields={fields}
        onSave={handleSave}
        onCancel={handleCancel}
        isOpen={isFormOpen}
      />
    </div>
  );
};

export default Accounts;
