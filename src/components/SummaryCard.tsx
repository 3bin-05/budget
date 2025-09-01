import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

interface SummaryCardProps {
  title: string;
  amount: number;
  icon: LucideIcon;
  color: 'green' | 'red' | 'blue';
  darkMode: boolean;
}

export function SummaryCard({ title, amount, icon: Icon, color, darkMode }: SummaryCardProps) {
  const colorClasses = {
    green: darkMode ? 'bg-emerald-900 text-emerald-300' : 'bg-emerald-50 text-emerald-700',
    red: darkMode ? 'bg-red-900 text-red-300' : 'bg-red-50 text-red-700',
    blue: darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-50 text-blue-700',
  };

  return (
    <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {title}
          </p>
          <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {formatCurrency(amount)}
          </p>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}