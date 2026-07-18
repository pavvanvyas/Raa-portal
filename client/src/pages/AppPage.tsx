import { useParams } from 'react-router-dom';

const appDetails: Record<string, { title: string; description: string }> = {
  invoice: { title: 'Invoice App', description: 'A hub app for invoicing and billing workflows.' },
  payments: { title: 'Payments App', description: 'A hub app for payment reconciliation and tracking.' },
  leave: { title: 'Leave App', description: 'A hub app for employee leave requests.' },
  payroll: { title: 'Payroll App', description: 'A hub app for payroll processing.' },
  stock: { title: 'Stock App', description: 'A hub app for inventory control.' },
  orders: { title: 'Orders App', description: 'A hub app for order management.' },
};

export default function AppPage() {
  const { app } = useParams<{ app: string }>();
  const details = app ? appDetails[app] : null;

  if (!details) {
    return <p>App not found.</p>;
  }

  return (
    <section>
      <h1>{details.title}</h1>
      <p>{details.description}</p>
      <div className="app-card">
        <p>Hub and spoke model: centralized portal hub with spoke modules and apps.</p>
      </div>
    </section>
  );
}
