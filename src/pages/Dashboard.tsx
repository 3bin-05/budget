import React, { useState } from 'react';
import { useBudget } from '../hooks/useBudget';
import { SummaryCard } from '../components/SummaryCard';
import { SpendingChart } from '../components/SpendingChart';
import { SearchFilter } from '../components/SearchFilter';
import { TransactionItem } from '../components/TransactionItem';
import { BudgetCard } from '../components/BudgetCard';
import { exportToCSV, exportToJSON } from '../utils/exportData';
import { DollarSign, TrendingUp, TrendingDown, Download, BarChart, PieChart } from 'lucide-react';
import toast from 'react-hot-toast';

interface DashboardProps {
  darkMode: boolean;
}

export function Dashboard({ darkMode }: DashboardProps) {
  const {
    transactions,
    budgets,
    filters,
    setFilters,
    totalIncome,
    totalExpenses,
    balance,
    updateTransaction,
    deleteTransaction,
    deleteBudget,
    categories,
    allTransactions,
  } = useBudget();

  const [chartType, setChartType] = useState<'pie' | 'bar'>('pie');

  const handleExportCSV = () => {
    exportToCSV(allTransactions, budgets);
    toast.success('Data exported as CSV!');
  };

  const handleExportJSON = () => {
    exportToJSON(allTransactions, budgets);
    toast.success('Data exported as JSON!');
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-200`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Financial Dashboard
            </h1>
            <p className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Monitor your spending and track your budgets
            </p>
          </div>
          
          <div className="flex space-x-3 mt-4 md:mt-0">
            <button
              onClick={handleExportCSV}
              className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors"
            >
              <Download size={18} />
              <span>Export CSV</span>
            </button>
            <button
              onClick={handleExportJSON}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
            >
              <Download size={18} />
              <span>Export JSON</span>
            </button>
          </div>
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
            title="Current Balance"
            amount={balance}
            icon={DollarSign}
            color={balance >= 0 ? 'green' : 'red'}
            darkMode={darkMode}
          />
        </div>

        {/* Charts and Budgets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Spending Chart */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Spending Analysis
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => setChartType('pie')}
                  className={`p-2 rounded-lg transition-colors ${
                    chartType === 'pie'
                      ? 'bg-blue-600 text-white'
                      : `${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`
                  }`}
                >
                  <PieChart size={18} />
                </button>
                <button
                  onClick={() => setChartType('bar')}
                  className={`p-2 rounded-lg transition-colors ${
                    chartType === 'bar'
                      ? 'bg-blue-600 text-white'
                      : `${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`
                  }`}
                >
                  <BarChart size={18} />
                </button>
              </div>
            </div>
            <SpendingChart 
              transactions={allTransactions} 
              darkMode={darkMode} 
              chartType={chartType}
            />
          </div>

          {/* Budgets */}
          <div className="space-y-4">
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Active Budgets
            </h2>
            {budgets.length === 0 ? (
              <div className={`${darkMode ? 'bg-gray-800 border-gray-700 text-gray-400' : 'bg-white border-gray-200 text-gray-500'} border rounded-xl p-8 text-center`}>
                <p>No budgets created yet</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {budgets.map(budget => (
                  <BudgetCard
                    key={budget.id}
                    budget={budget}
                    onDelete={deleteBudget}
                    darkMode={darkMode}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <SearchFilter
          filters={filters}
          onFiltersChange={setFilters}
          categories={categories}
          darkMode={darkMode}
        />

        {/* Transactions List */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-6 shadow-sm mt-8`}>
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            All Transactions ({transactions.length})
          </h2>
          
          {transactions.length === 0 ? (
            <div className="text-center py-12">
              <TrendingUp size={48} className={`mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
              <h3 className={`text-lg font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                No transactions found
              </h3>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Try adjusting your filters or add some transactions
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map(transaction => (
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