export const dummyData = {
  leads: [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', source: 'Website', score: 85, status: 'New' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '987-654-3210', source: 'Referral', score: 92, status: 'Qualified' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '555-123-4567', source: 'Social Media', score: 78, status: 'Contacted' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', phone: '444-567-8901', source: 'Trade Show', score: 88, status: 'Proposal' },
    { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', phone: '333-789-0123', source: 'Cold Call', score: 65, status: 'Lost' },
  ],
  accounts: [
    { id: 1, name: 'TechCorp Inc.', industry: 'Technology', website: 'techcorp.com', revenue: 5000000, employees: 150 },
    { id: 2, name: 'Global Solutions Ltd.', industry: 'Consulting', website: 'globalsolutions.com', revenue: 2000000, employees: 75 },
    { id: 3, name: 'Innovate LLC', industry: 'Software', website: 'innovate.com', revenue: 10000000, employees: 300 },
    { id: 4, name: 'RetailMax', industry: 'Retail', website: 'retailmax.com', revenue: 1500000, employees: 50 },
    { id: 5, name: 'HealthFirst', industry: 'Healthcare', website: 'healthfirst.com', revenue: 8000000, employees: 200 },
  ],
  contacts: [
    { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@techcorp.com', phone: '123-456-7890', accountId: 1, role: 'CEO' },
    { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane@globalsolutions.com', phone: '987-654-3210', accountId: 2, role: 'Manager' },
    { id: 3, firstName: 'Bob', lastName: 'Johnson', email: 'bob@innovate.com', phone: '555-123-4567', accountId: 3, role: 'CTO' },
    { id: 4, firstName: 'Alice', lastName: 'Brown', email: 'alice@retailmax.com', phone: '444-567-8901', accountId: 4, role: 'VP Sales' },
    { id: 5, firstName: 'Charlie', lastName: 'Wilson', email: 'charlie@healthfirst.com', phone: '333-789-0123', accountId: 5, role: 'Director' },
  ],
  deals: [
    { id: 1, name: 'TechCorp Software License', accountId: 1, contactId: 1, amount: 50000, stage: 'Prospecting', probability: 20, closeDate: '2024-12-01' },
    { id: 2, name: 'Global Solutions Consulting', accountId: 2, contactId: 2, amount: 75000, stage: 'Proposal', probability: 60, closeDate: '2024-11-15' },
    { id: 3, name: 'Innovate Custom Development', accountId: 3, contactId: 3, amount: 150000, stage: 'Negotiation', probability: 80, closeDate: '2024-10-30' },
    { id: 4, name: 'RetailMax POS System', accountId: 4, contactId: 4, amount: 30000, stage: 'Closed Won', probability: 100, closeDate: '2024-09-20' },
    { id: 5, name: 'HealthFirst EMR Upgrade', accountId: 5, contactId: 5, amount: 100000, stage: 'Closed Lost', probability: 0, closeDate: '2024-08-15' },
  ],
  activities: [
    { id: 1, type: 'Call', subject: 'Initial Contact', date: '2024-09-01', contactId: 1, dealId: 1, notes: 'Discussed requirements' },
    { id: 2, type: 'Email', subject: 'Proposal Sent', date: '2024-09-05', contactId: 2, dealId: 2, notes: 'Sent detailed proposal' },
    { id: 3, type: 'Meeting', subject: 'Demo Session', date: '2024-09-10', contactId: 3, dealId: 3, notes: 'Product demo went well' },
    { id: 4, type: 'Task', subject: 'Follow-up Call', date: '2024-09-15', contactId: 4, dealId: 4, notes: 'Schedule follow-up' },
    { id: 5, type: 'Note', subject: 'Customer Feedback', date: '2024-09-20', contactId: 5, dealId: 5, notes: 'Positive feedback received' },
  ],
};
