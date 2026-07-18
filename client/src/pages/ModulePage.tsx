import { useParams, Link } from 'react-router-dom';

const appsByModule: Record<string, Array<{ id: string; title: string; description: string }>> = {
  finance: [
    { id: 'invoice', title: 'Invoice App', description: 'Create and manage invoices.' },
    { id: 'payments', title: 'Payments App', description: 'Track payments and receipts.' },
  ],
  hr: [
    { id: 'leave', title: 'Leave App', description: 'Request and approve leave.' },
    { id: 'payroll', title: 'Payroll App', description: 'Manage payroll runs.' },
  ],
  inventory: [
    { id: 'stock', title: 'Stock App', description: 'Track inventory levels.' },
    { id: 'orders', title: 'Orders App', description: 'Process purchase orders.' },
  ],
};

export default function ModulePage() {
  const { module } = useParams<{ module: string }>();
  const apps = module ? appsByModule[module] : [];

  if (!module || !apps) {
    return <p>Module not found.</p>;
  }

  return (
    <section>
      <h1>{module.toUpperCase()} Launcher</h1>
      <div className="cards">
        {apps.map((app) => (
          <Link key={app.id} to={`/${module}/${app.id}`} className="card">
            <strong>{app.title}</strong>
            <p>{app.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
