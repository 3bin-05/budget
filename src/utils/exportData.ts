import { Transaction, Budget } from '../types';

export function exportToCSV(transactions: Transaction[], budgets: Budget[]) {
  const csvContent = [
    ['Type', 'Category', 'Description', 'Amount', 'Date', 'Budget ID'],
    ...transactions.map(t => [
      t.type,
      t.category,
      t.description,
      t.amount.toString(),
      t.date,
      t.budgetId || ''
    ])
  ].map(row => row.join(',')).join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `budget-data-${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  window.URL.revokeObjectURL(url);
}

export function exportToJSON(transactions: Transaction[], budgets: Budget[]) {
  const data = {
    transactions,
    budgets,
    exportDate: new Date().toISOString(),
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `budget-data-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  window.URL.revokeObjectURL(url);
}