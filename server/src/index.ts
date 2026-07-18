import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const modules = [
  { id: 'finance', name: 'Finance' },
  { id: 'hr', name: 'HR / Payroll' },
  { id: 'inventory', name: 'Inventory' },
];

const apps = {
  finance: [
    { id: 'invoice', name: 'Invoice App', description: 'Create and manage invoices.' },
    { id: 'payments', name: 'Payments App', description: 'Track payments and receipts.' },
  ],
  hr: [
    { id: 'leave', name: 'Leave App', description: 'Request and approve leave.' },
    { id: 'payroll', name: 'Payroll App', description: 'Manage payroll runs.' },
  ],
  inventory: [
    { id: 'stock', name: 'Stock App', description: 'Track inventory levels.' },
    { id: 'orders', name: 'Orders App', description: 'Process purchase orders.' },
  ],
};

app.get('/api/hub', (req, res) => {
  res.json({ message: 'Raa Portal Hub', modules });
});

app.get('/api/modules/:module/apps', (req, res) => {
  const { module } = req.params;
  const moduleApps = apps[module as keyof typeof apps];

  if (!moduleApps) {
    return res.status(404).json({ error: 'Module not found' });
  }

  res.json(moduleApps);
});

app.get('/api/apps/:app', (req, res) => {
  const { app } = req.params;
  const found = Object.values(apps).flat().find((item) => item.id === app);

  if (!found) {
    return res.status(404).json({ error: 'App not found' });
  }

  res.json(found);
});

const port = Number(process.env.PORT || 5000);
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
