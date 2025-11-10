import { useState } from 'react';
import EntityList from './EntityList';
import EntityForm from './EntityForm';
import { dummyData } from '../data/dummyData';

const Deals = () => {
  const [deals, setDeals] = useState(dummyData.deals);
  const [accounts] = useState(dummyData.accounts);
  const [contacts] = useState(dummyData.contacts);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'amount', label: 'Amount' },
    { key: 'stage', label: 'Stage' },
    { key: 'probability', label: 'Probability (%)' },
    { key: 'closeDate', label: 'Close Date' },
  ];

  const fields = [
    { key: 'name', label: 'Name', type: 'text', required: true },
    { key: 'accountId', label: 'Account', type: 'select', options: accounts.map(acc => ({ value: acc.id, label: acc.name })), required: true },
    { key: 'contactId', label: 'Contact', type: 'select', options: contacts.map(con => ({ value: con.id, label: `${con.firstName} ${con.lastName}` })), required: true },
    { key: 'amount', label: 'Amount', type: 'number', required: true },
    { key: 'stage', label: 'Stage', type: 'select', options: [
      { value: 'Prospecting', label: 'Prospecting' },
      { value: 'Qualification', label: 'Qualification' },
      { value: 'Proposal', label: 'Proposal' },
      { value: 'Negotiation', label: 'Negotiation' },
      { value: 'Closed Won', label: 'Closed Won' },
      { value: 'Closed Lost', label: 'Closed Lost' },
    ], required: true },
    { key: 'probability', label: 'Probability (%)', type: 'number', required: true },
    { key: 'closeDate', label: 'Close Date', type: 'date', required: true },
  ];

  const handleAdd = () => {
    setEditingDeal(null);
    setIsFormOpen(true);
  };

  const handleEdit = (deal) => {
    setEditingDeal(deal);
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    setDeals(deals.filter(deal => deal.id !== id));
  };

  const handleSave = (formData) => {
    if (editingDeal) {
      setDeals(deals.map(deal => deal.id === editingDeal.id ? { ...formData, id: editingDeal.id } : deal));
    } else {
      const newDeal = { ...formData, id: Math.max(...deals.map(d => d.id)) + 1 };
      setDeals([...deals, newDeal]);
    }
    setIsFormOpen(false);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
  };

  const stages = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];
  const pipelineData = stages.map(stage => ({
    stage,
    deals: deals.filter(deal => deal.stage === stage),
  }));

  return (
    <div className="deals">
      <h1>Deals</h1>
      <div className="pipeline-view">
        <h2>Pipeline</h2>
        <div className="pipeline-stages">
          {pipelineData.map(({ stage, deals: stageDeals }) => (
            <div key={stage} className="pipeline-stage">
              <h3>{stage}</h3>
              <div className="stage-deals">
                {stageDeals.map(deal => (
                  <div key={deal.id} className="deal-card" onClick={() => handleEdit(deal)}>
                    <h4>{deal.name}</h4>
                    <p>${deal.amount.toLocaleString()}</p>
                    <p>{deal.probability}%</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <h2>List View</h2>
      <EntityList
        data={deals}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
      />
      <EntityForm
        entity={editingDeal}
        fields={fields}
        onSave={handleSave}
        onCancel={handleCancel}
        isOpen={isFormOpen}
      />
    </div>
  );
};

export default Deals;
