import { Link } from 'react-router-dom';

const modules = [
  { id: 'finance', title: 'Finance' },
  { id: 'hr', title: 'HR / Payroll' },
  { id: 'inventory', title: 'Inventory' },
];

export default function Dashboard() {
  return (
    <section>
      <h1>Company Portal Hub</h1>
      <p>Choose a module to open the app launcher.</p>
      <div className="cards">
        {modules.map((module) => (
          <Link key={module.id} to={`/${module.id}`} className="card">
            <strong>{module.title}</strong>
            <p>Open module launcher</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
