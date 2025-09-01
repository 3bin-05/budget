import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBudget } from '../hooks/useBudget';
import { Plus, ArrowLeft } from 'lucide-react';

interface AddTransactionProps {
  darkMode: boolean;
}

export function AddTransaction({ darkMode }: AddTransactionProps) {
  const navigate = useNavigate();
  const { addTransaction, addBudget, budgets } = useBudget();
  
  const [formType, setFormType] = useState<'transaction' | 'budget'>('transaction');
  const [transactionForm, setTransactionForm] = useState({
    type: 'expense' as 'income' | 'expense',
    category: '',
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    budgetId: '',
  });

  const [budgetForm, setBudgetForm] = useState({
    name: '',
    category: '',
    description: '',
    allocatedAmount: '',
  });

  const handleTransactionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!transactionForm.description || !transactionForm.amount || !transactionForm.category) {
      return;
    }

    addTransaction({
      type: transactionForm.type,
      category: transactionForm.category,
      description: transactionForm.description,
      amount: parseFloat(transactionForm.amount),
      date: transactionForm.date,
      budgetId: transactionForm.budgetId || undefined,
    });

    setTransactionForm({
      type: 'expense',
      category: '',
      description: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      budgetId: '',
    });

    navigate('/');
  };

  const handleBudgetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!budgetForm.name || !budgetForm.allocatedAmount || !budgetForm.category) {
      return;
    }

    addBudget({
      name: budgetForm.name,
      category: budgetForm.category,
      description: budgetForm.description,
      allocatedAmount: parseFloat(budgetForm.allocatedAmount),
    });

    setBudgetForm({
      name: '',
      category: '',
      description: '',
      allocatedAmount: '',
    });

    navigate('/dashboard');
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-200`}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className={`p-2 rounded-lg ${darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-white text-gray-600 hover:bg-gray-100'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'} transition-colors`}
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Add New {formType === 'transaction' ? 'Transaction' : 'Budget'}
          </h1>
        </div>

        {/* Form Type Toggle */}
        <div className="flex space-x-2 mb-8">
          <button
            onClick={() => setFormType('transaction')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              formType === 'transaction'
                ? 'bg-blue-600 text-white'
                : `${darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-white text-gray-600 hover:bg-gray-100'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`
            }`}
          >
            Add Transaction
          </button>
          <button
            onClick={() => setFormType('budget')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              formType === 'budget'
                ? 'bg-blue-600 text-white'
                : `${darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-white text-gray-600 hover:bg-gray-100'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`
            }`}
          >
            Create Budget
          </button>
        </div>

        {/* Forms */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-8 shadow-sm`}>
          {formType === 'transaction' ? (
            <form onSubmit={handleTransactionSubmit} className="space-y-6">
              <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Transaction Details
              </h2>

              {/* Transaction Type */}
              <div className="flex space-x-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="type"
                    value="income"
                    checked={transactionForm.type === 'income'}
                    onChange={(e) => setTransactionForm(prev => ({ ...prev, type: e.target.value as 'income' | 'expense' }))}
                    className="text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Income</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="type"
                    value="expense"
                    checked={transactionForm.type === 'expense'}
                    onChange={(e) => setTransactionForm(prev => ({ ...prev, type: e.target.value as 'income' | 'expense' }))}
                    className="text-red-600 focus:ring-red-500"
                  />
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Expense</span>
                </label>
              </div>

              {/* Budget Selection (for expenses) */}
              {transactionForm.type === 'expense' && budgets.length > 0 && (
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Budget (Optional)
                  </label>
                  <select
                    value={transactionForm.budgetId}
                    onChange={(e) => setTransactionForm(prev => ({ ...prev, budgetId: e.target.value }))}
                    className={`w-full px-4 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  >
                    <option value="">No budget</option>
                    {budgets.map(budget => (
                      <option key={budget.id} value={budget.id}>
                        {budget.name} ({budget.category})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Category */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Category *
                </label>
                <input
                  type="text"
                  value={transactionForm.category}
                  onChange={(e) => setTransactionForm(prev => ({ ...prev, category: e.target.value }))}
                  className={`w-full px-4 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="e.g., Food, Entertainment, Salary"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Description *
                </label>
                <input
                  type="text"
                  value={transactionForm.description}
                  onChange={(e) => setTransactionForm(prev => ({ ...prev, description: e.target.value }))}
                  className={`w-full px-4 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="e.g., Grocery shopping, Monthly salary"
                  required
                />
              </div>

              {/* Amount and Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Amount *
                  </label>
                  <input
                    type="number"
                    value={transactionForm.amount}
                    onChange={(e) => setTransactionForm(prev => ({ ...prev, amount: e.target.value }))}
                    className={`w-full px-4 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Date *
                  </label>
                  <input
                    type="date"
                    value={transactionForm.date}
                    onChange={(e) => setTransactionForm(prev => ({ ...prev, date: e.target.value }))}
                    className={`w-full px-4 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                <Plus size={20} />
                <span>Add Transaction</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleBudgetSubmit} className="space-y-6">
              <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget Details
              </h2>

              {/* Budget Name */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Budget Name *
                </label>
                <input
                  type="text"
                  value={budgetForm.name}
                  onChange={(e) => setBudgetForm(prev => ({ ...prev, name: e.target.value }))}
                  className={`w-full px-4 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="e.g., Monthly Groceries, Entertainment Budget"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Category *
                </label>
                <input
                  type="text"
                  value={budgetForm.category}
                  onChange={(e) => setBudgetForm(prev => ({ ...prev, category: e.target.value }))}
                  className={`w-full px-4 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="e.g., Food, Transportation, Entertainment"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Description
                </label>
                <textarea
                  value={budgetForm.description}
                  onChange={(e) => setBudgetForm(prev => ({ ...prev, description: e.target.value }))}
                  className={`w-full px-4 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="Optional description for this budget"
                  rows={3}
                />
              </div>

              {/* Allocated Amount */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Budget Amount *
                </label>
                <input
                  type="number"
                  value={budgetForm.allocatedAmount}
                  onChange={(e) => setBudgetForm(prev => ({ ...prev, allocatedAmount: e.target.value }))}
                  className={`w-full px-4 py-2 border rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                <Plus size={20} />
                <span>Create Budget</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}