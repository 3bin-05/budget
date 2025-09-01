import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Transaction, Budget, FilterOptions } from '../types';
import { format, isAfter, isBefore, parseISO } from 'date-fns';
import toast from 'react-hot-toast';

export function useBudget() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('budgetApp_transactions', []);
  const [budgets, setBudgets] = useLocalStorage<Budget[]>('budgetApp_budgets', []);
  const [filters, setFilters] = useState<FilterOptions>({
    category: '',
    dateFrom: '',
    dateTo: '',
    type: 'all',
    search: ''
  });

  // Add transaction
  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
    };
    
    setTransactions(prev => [...prev, newTransaction]);
    
    // Update budget if it's an expense
    if (transaction.type === 'expense' && transaction.budgetId) {
      setBudgets(prev => prev.map(budget => 
        budget.id === transaction.budgetId 
          ? { ...budget, spentAmount: budget.spentAmount + transaction.amount }
          : budget
      ));
    }
    
    toast.success(`${transaction.type === 'income' ? 'Income' : 'Expense'} added successfully!`);
  }, [setTransactions, setBudgets]);

  // Add budget
  const addBudget = useCallback((budget: Omit<Budget, 'id' | 'spentAmount' | 'createdAt'>) => {
    const newBudget: Budget = {
      ...budget,
      id: crypto.randomUUID(),
      spentAmount: 0,
      createdAt: new Date().toISOString(),
    };
    
    setBudgets(prev => [...prev, newBudget]);
    toast.success('Budget created successfully!');
  }, [setBudgets]);

  // Update transaction
  const updateTransaction = useCallback((id: string, updatedTransaction: Partial<Transaction>) => {
    setTransactions(prev => prev.map(transaction => 
      transaction.id === id ? { ...transaction, ...updatedTransaction } : transaction
    ));
    toast.success('Transaction updated successfully!');
  }, [setTransactions]);

  // Delete transaction
  const deleteTransaction = useCallback((id: string) => {
    const transaction = transactions.find(t => t.id === id);
    if (!transaction) return;

    setTransactions(prev => prev.filter(t => t.id !== id));
    
    // Update budget if it was an expense
    if (transaction.type === 'expense' && transaction.budgetId) {
      setBudgets(prev => prev.map(budget => 
        budget.id === transaction.budgetId 
          ? { ...budget, spentAmount: Math.max(0, budget.spentAmount - transaction.amount) }
          : budget
      ));
    }
    
    toast.success('Transaction deleted successfully!');
  }, [transactions, setTransactions, setBudgets]);

  // Delete budget
  const deleteBudget = useCallback((id: string) => {
    setBudgets(prev => prev.filter(budget => budget.id !== id));
    // Also remove associated transactions
    setTransactions(prev => prev.filter(t => t.budgetId !== id));
    toast.success('Budget deleted successfully!');
  }, [setBudgets, setTransactions]);

  // Filter transactions
  const filteredTransactions = transactions.filter(transaction => {
    const matchesCategory = !filters.category || transaction.category === filters.category;
    const matchesType = filters.type === 'all' || transaction.type === filters.type;
    const matchesSearch = !filters.search || 
      transaction.description.toLowerCase().includes(filters.search.toLowerCase()) ||
      transaction.category.toLowerCase().includes(filters.search.toLowerCase());
    
    let matchesDate = true;
    if (filters.dateFrom || filters.dateTo) {
      const transactionDate = parseISO(transaction.date);
      if (filters.dateFrom) {
        matchesDate = matchesDate && isAfter(transactionDate, parseISO(filters.dateFrom));
      }
      if (filters.dateTo) {
        matchesDate = matchesDate && isBefore(transactionDate, parseISO(filters.dateTo));
      }
    }
    
    return matchesCategory && matchesType && matchesSearch && matchesDate;
  });

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const balance = totalIncome - totalExpenses;

  // Get categories for filtering
  const categories = [...new Set(transactions.map(t => t.category))];

  return {
    transactions: filteredTransactions,
    budgets,
    filters,
    setFilters,
    addTransaction,
    addBudget,
    updateTransaction,
    deleteTransaction,
    deleteBudget,
    totalIncome,
    totalExpenses,
    balance,
    categories,
    allTransactions: transactions,
  };
}