import { Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ModulePage from './pages/ModulePage';
import AppPage from './pages/AppPage';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/finance', label: 'Finance' },
  { path: '/hr', label: 'HR' },
  { path: '/inventory', label: 'Inventory' },
];

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Raa Portal</div>
        <nav>
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className="nav-link">
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/:module" element={<ModulePage />} />
          <Route path="/:module/:app" element={<AppPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
