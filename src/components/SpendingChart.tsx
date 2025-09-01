import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Transaction } from '../types';

interface SpendingChartProps {
  transactions: Transaction[];
  darkMode: boolean;
  chartType: 'pie' | 'bar';
}

const COLORS = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4', '#84CC16', '#F97316'];

export function SpendingChart({ transactions, darkMode, chartType }: SpendingChartProps) {
  const expenseData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, transaction) => {
      const category = transaction.category;
      acc[category] = (acc[category] || 0) + transaction.amount;
      return acc;
    }, {} as Record<string, number>);

  const chartData = Object.entries(expenseData).map(([category, amount]) => ({
    category,
    amount,
  }));

  if (chartData.length === 0) {
    return (
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700 text-gray-400' : 'bg-white border-gray-200 text-gray-500'} border rounded-xl p-8 text-center`}>
        <p>No expense data to display</p>
      </div>
    );
  }

  return (
    <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-6 shadow-sm`}>
      <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        Spending by Category
      </h3>
      
      <ResponsiveContainer width="100%" height={300}>
        {chartType === 'pie' ? (
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="amount"
            >
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => [`$${value.toFixed(2)}`, 'Amount']}
              contentStyle={{
                backgroundColor: darkMode ? '#374151' : '#ffffff',
                borderColor: darkMode ? '#4B5563' : '#E5E7EB',
                color: darkMode ? '#ffffff' : '#000000'
              }}
            />
          </PieChart>
        ) : (
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#4B5563' : '#E5E7EB'} />
            <XAxis 
              dataKey="category" 
              tick={{ fill: darkMode ? '#D1D5DB' : '#6B7280', fontSize: 12 }}
              axisLine={{ stroke: darkMode ? '#4B5563' : '#E5E7EB' }}
            />
            <YAxis 
              tick={{ fill: darkMode ? '#D1D5DB' : '#6B7280', fontSize: 12 }}
              axisLine={{ stroke: darkMode ? '#4B5563' : '#E5E7EB' }}
            />
            <Tooltip 
              formatter={(value: number) => [`$${value.toFixed(2)}`, 'Amount']}
              contentStyle={{
                backgroundColor: darkMode ? '#374151' : '#ffffff',
                borderColor: darkMode ? '#4B5563' : '#E5E7EB',
                color: darkMode ? '#ffffff' : '#000000'
              }}
            />
            <Legend />
            <Bar dataKey="amount" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}