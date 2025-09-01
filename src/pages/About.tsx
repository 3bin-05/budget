import React from 'react';
import { DollarSign, Target, TrendingUp, BarChart3, Shield, Smartphone } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

export function About({ darkMode }: AboutProps) {
  const features = [
    {
      icon: DollarSign,
      title: 'Smart Budgeting',
      description: 'Create and manage budgets with real-time tracking and alerts when you approach limits.'
    },
    {
      icon: TrendingUp,
      title: 'Expense Tracking',
      description: 'Monitor your spending patterns with detailed transaction history and categorization.'
    },
    {
      icon: BarChart3,
      title: 'Visual Analytics',
      description: 'Understand your finances better with interactive charts and spending breakdowns.'
    },
    {
      icon: Target,
      title: 'Goal Setting',
      description: 'Set financial goals and track your progress with intuitive budget allocation tools.'
    },
    {
      icon: Shield,
      title: 'Secure Storage',
      description: 'Your financial data is stored securely in your browser with local storage.'
    },
    {
      icon: Smartphone,
      title: 'Mobile Friendly',
      description: 'Access your budgets anywhere with our fully responsive design.'
    }
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-200`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className={`text-4xl md:text-5xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            About BudgetTracker
          </h1>
          <p className={`text-xl max-w-3xl mx-auto leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            A comprehensive personal finance management tool designed to help you take control of your money, 
            track expenses, and achieve your financial goals with ease and confidence.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-600'
              }`}>
                <feature.icon size={24} />
              </div>
              <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {feature.title}
              </h3>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} leading-relaxed`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-8 shadow-sm`}>
          <h2 className={`text-2xl font-bold text-center mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                darkMode ? 'bg-emerald-900 text-emerald-300' : 'bg-emerald-100 text-emerald-600'
              }`}>
                <span className="text-xl font-bold">1</span>
              </div>
              <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Create Budgets
              </h3>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Set up budgets for different categories like food, entertainment, and transportation.
              </p>
            </div>

            <div className="text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-600'
              }`}>
                <span className="text-xl font-bold">2</span>
              </div>
              <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Track Expenses
              </h3>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Record your income and expenses with detailed descriptions and categories.
              </p>
            </div>

            <div className="text-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                darkMode ? 'bg-purple-900 text-purple-300' : 'bg-purple-100 text-purple-600'
              }`}>
                <span className="text-xl font-bold">3</span>
              </div>
              <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Monitor Progress
              </h3>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Visualize your spending patterns with charts and stay on track with your financial goals.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Built with React, TypeScript, and Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}