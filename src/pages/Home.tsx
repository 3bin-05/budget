import React from 'react';
import { Link } from 'react-router-dom';
import { useBudget } from '../hooks/useBudget';
import { SummaryCard } from '../components/SummaryCard';
import { TransactionItem } from '../components/TransactionItem';
import { DollarSign, TrendingUp, TrendingDown, Plus } from 'lucide-react';

interface HomeProps {
  darkMode: boolean;
}

export function Home({ darkMode }: HomeProps) {
  const { 
    transactions, 
    totalIncome, 
    totalExpenses, 
    balance, 
    updateTransaction, 
    deleteTransaction 
  } = useBudget();

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-200`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Welcome to BudgetTracker
          </h1>
          <p className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Take control of your finances with smart budgeting and expense tracking
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <SummaryCard
            title="Total Income"
            amount={totalIncome}
            icon={TrendingUp}
            color="green"
            darkMode={darkMode}
          />
          <SummaryCard
            title="Total Expenses"
            amount={totalExpenses}
            icon={TrendingDown}
            color="red"
            darkMode={darkMode}
          />
          <SummaryCard
            title="Balance"
            amount={balance}
            icon={DollarSign}
            color={balance >= 0 ? 'green' : 'red'}
            darkMode={darkMode}
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link
            to="/add-transaction"
            className={`${darkMode ? 'bg-gradient-to-r from-blue-900 to-purple-900 hover:from-blue-800 hover:to-purple-800' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} text-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 group`}
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white bg-opacity-20 rounded-lg group-hover:bg-opacity-30 transition-all">
                <Plus size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Add Transaction</h3>
                <p className="text-blue-100">Record a new income or expense</p>
              </div>
            </div>
          </Link>

          <Link
            to="/dashboard"
            className={`${darkMode ? 'bg-gradient-to-r from-emerald-900 to-blue-900 hover:from-emerald-800 hover:to-blue-800' : 'bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700'} text-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 group`}
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white bg-opacity-20 rounded-lg group-hover:bg-opacity-30 transition-all">
                <TrendingUp size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">View Dashboard</h3>
                <p className="text-emerald-100">Analyze your spending patterns</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Transactions */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-6 shadow-sm`}>
          <div className="flex justify-between items-center mb-6">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Recent Transactions
            </h2>
            <Link
              to="/dashboard"
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              View All
            </Link>
          </div>

          {recentTransactions.length === 0 ? (
            <div className="text-center py-12">
              <TrendingUp size={48} className={`mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
              <h3 className={`text-lg font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                No transactions yet
              </h3>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                Start tracking your finances by adding your first transaction
              </p>
              <Link
                to="/add-transaction"
                className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
              >
                <Plus size={20} />
                <span>Add Transaction</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentTransactions.map(transaction => (
                <TransactionItem
                  key={transaction.id}
                  transaction={transaction}
                  onUpdate={updateTransaction}
                  onDelete={deleteTransaction}
                  darkMode={darkMode}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}