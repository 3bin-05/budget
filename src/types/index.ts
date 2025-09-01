export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  date: string;
  budgetId?: string;
}

export interface Budget {
  id: string;
  name: string;
  category: string;
  description: string;
  allocatedAmount: number;
  spentAmount: number;
  createdAt: string;
}

export interface FilterOptions {
  category: string;
  dateFrom: string;
  dateTo: string;
  type: 'all' | 'income' | 'expense';
  search: string;
}