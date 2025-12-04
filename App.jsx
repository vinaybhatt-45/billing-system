import { NavLink, Route, Routes } from 'react-router-dom';
import PosPage from './pages/PosPage.jsx';
import InventoryPage from './pages/InventoryPage.jsx';
import InvoicesPage from './pages/InvoicesPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1 className="logo">POS System</h1>
        <nav>
          <NavLink to="/" end>POS</NavLink>
          <NavLink to="/inventory">Inventory</NavLink>
          <NavLink to="/invoices">Invoices</NavLink>
          <NavLink to="/reports">Reports</NavLink>
        </nav>
      </aside>
      <main className="main">
        <Routes>
          <Route path="/" element={<PosPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/invoices" element={<InvoicesPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Routes>
      </main>
    </div>
  );
}



