import { dummyData } from '../data/dummyData';

const Dashboard = () => {
  const { leads, accounts, contacts, deals, activities } = dummyData;

  const totalLeads = leads.length;
  const qualifiedLeads = leads.filter(lead => lead.status === 'Qualified').length;
  const totalAccounts = accounts.length;
  const totalContacts = contacts.length;
  const totalDeals = deals.length;
  const openDeals = deals.filter(deal => deal.stage !== 'Closed Won' && deal.stage !== 'Closed Lost').length;
  const totalRevenue = deals.filter(deal => deal.stage === 'Closed Won').reduce((sum, deal) => sum + deal.amount, 0);
  const totalActivities = activities.length;

  const recentActivities = activities.slice(-5).reverse();

  return (
    <div className="dashboard">
      <h1>CRM Dashboard</h1>
      <div className="kpi-grid">
        <div className="kpi-card">
          <h3>Total Leads</h3>
          <p className="kpi-value">{totalLeads}</p>
          <p className="kpi-subtext">Qualified: {qualifiedLeads}</p>
        </div>
        <div className="kpi-card">
          <h3>Accounts</h3>
          <p className="kpi-value">{totalAccounts}</p>
        </div>
        <div className="kpi-card">
          <h3>Contacts</h3>
          <p className="kpi-value">{totalContacts}</p>
        </div>
        <div className="kpi-card">
          <h3>Open Deals</h3>
          <p className="kpi-value">{openDeals}</p>
          <p className="kpi-subtext">Total: {totalDeals}</p>
        </div>
        <div className="kpi-card">
          <h3>Total Revenue</h3>
          <p className="kpi-value">${totalRevenue.toLocaleString()}</p>
        </div>
        <div className="kpi-card">
          <h3>Activities</h3>
          <p className="kpi-value">{totalActivities}</p>
        </div>
      </div>
      <div className="recent-activities">
        <h2>Recent Activities</h2>
        <ul>
          {recentActivities.map(activity => (
            <li key={activity.id}>
              <strong>{activity.type}:</strong> {activity.subject} - {activity.date}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
