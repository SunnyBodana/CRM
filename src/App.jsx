import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Leads from './components/Leads';
import Accounts from './components/Accounts';
import Contacts from './components/Contacts';
import Deals from './components/Deals';
import Activities from './components/Activities';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-brand">
            <h2>CRM System</h2>
          </div>
          <ul className="nav-links">
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/leads">Leads</Link></li>
            <li><Link to="/accounts">Accounts</Link></li>
            <li><Link to="/contacts">Contacts</Link></li>
            <li><Link to="/deals">Deals</Link></li>
            <li><Link to="/activities">Activities</Link></li>
          </ul>
        </nav>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/deals" element={<Deals />} />
            <Route path="/activities" element={<Activities />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
