import React from 'react';
import { Budget } from '../types';
import { formatCurrency } from '../utils/formatters';
import { Trash2 } from 'lucide-react';

interface BudgetCardProps {
  budget: Budget;
  onDelete: (id: string) => void;
  darkMode: boolean;
}

export function BudgetCard({ budget, onDelete, darkMode }: BudgetCardProps) {
  const progress = (budget.spentAmount / budget.allocatedAmount) * 100;
  const remaining = budget.allocatedAmount - budget.spentAmount;
  const isOverBudget = budget.spentAmount > budget.allocatedAmount;

  return (
    <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {budget.name}
          </h3>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {budget.category}
          </p>
          <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {budget.description}
          </p>
        </div>
        <button
          onClick={() => onDelete(budget.id)}
          className="p-2 text-red-600 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900 rounded-md transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            Spent: {formatCurrency(budget.spentAmount)}
          </span>
          <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            Budget: {formatCurrency(budget.allocatedAmount)}
          </span>
        </div>

        <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              isOverBudget ? 'bg-red-500' : progress > 80 ? 'bg-yellow-500' : 'bg-emerald-500'
            }`}
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        <div className="flex justify-between items-center">
          <span className={`text-sm font-medium ${
            remaining >= 0 
              ? 'text-emerald-600 dark:text-emerald-400' 
              : 'text-red-600 dark:text-red-400'
          }`}>
            {remaining >= 0 ? 'Remaining' : 'Over budget'}: {formatCurrency(Math.abs(remaining))}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full ${
            progress < 50
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300'
              : progress < 80
              ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
              : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
          }`}>
            {progress.toFixed(1)}% used
          </span>
        </div>
      </div>
    </div>
  );
}