# BudgetTracker - Personal Finance Management App

A comprehensive React-based budgeting application designed to help users track expenses, manage budgets, and gain insights into their financial habits.

## Features

### Core Functionality
- **Budget Management**: Create and manage budgets with categories, descriptions, and allocated amounts
- **Expense Tracking**: Add, edit, and delete income and expense transactions
- **Financial Overview**: Real-time calculation of total income, expenses, and remaining balance
- **Transaction History**: Complete list of all transactions with search and filtering capabilities
- **Data Persistence**: All data stored locally using localStorage

### Enhanced Features
- **Interactive Dashboard**: Visual charts and analytics for spending patterns
- **Dark Mode**: Toggle between light and dark themes with smooth transitions
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewing
- **Search & Filter**: Advanced filtering by category, date range, transaction type, and text search
- **Data Export**: Export your financial data in CSV and JSON formats
- **Toast Notifications**: User-friendly feedback for all actions
- **Budget Progress Tracking**: Visual progress bars and alerts for budget limits

### Technical Features
- **React Router**: Multi-page navigation with clean URLs
- **TypeScript**: Full type safety throughout the application
- **Recharts Integration**: Beautiful, interactive charts for data visualization
- **Modern UI/UX**: Built with Tailwind CSS for a polished, professional appearance

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Charts**: Recharts
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Date Handling**: date-fns
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd budget-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BudgetCard.tsx
│   ├── Navigation.tsx
│   ├── SearchFilter.tsx
│   ├── SpendingChart.tsx
│   ├── SummaryCard.tsx
│   └── TransactionItem.tsx
├── hooks/               # Custom React hooks
│   ├── useBudget.ts
│   └── useLocalStorage.ts
├── pages/               # Page components
│   ├── About.tsx
│   ├── AddTransaction.tsx
│   ├── Dashboard.tsx
│   └── Home.tsx
├── types/               # TypeScript type definitions
│   └── index.ts
├── utils/               # Utility functions
│   ├── exportData.ts
│   └── formatters.ts
├── App.tsx             # Main application component
├── index.css           # Global styles
└── main.tsx            # Application entry point
```

## Usage Guide

### Adding Transactions
1. Navigate to "Add Transaction" page
2. Choose between Income or Expense
3. Fill in category, description, amount, and date
4. Optionally link expenses to existing budgets
5. Submit the form

### Creating Budgets
1. Go to "Add Transaction" page
2. Switch to "Create Budget" tab
3. Enter budget name, category, description, and allocated amount
4. Submit to create the budget

### Viewing Analytics
1. Visit the Dashboard page
2. View summary cards for income, expenses, and balance
3. Analyze spending patterns with interactive charts
4. Switch between pie and bar chart views
5. Review budget progress and remaining amounts

### Filtering Transactions
1. Use the search bar to find specific transactions
2. Filter by category, transaction type, or date range
3. Clear filters to reset the view

### Exporting Data
1. Go to the Dashboard
2. Click "Export CSV" or "Export JSON" buttons
3. Files will be downloaded with timestamp

## Customization

### Adding New Categories
Categories are automatically created when you add transactions. Simply type a new category name when creating a transaction.

### Modifying Colors
The color system is defined in the components using Tailwind CSS classes. Key colors:
- Primary: Blue (#3B82F6)
- Secondary: Emerald (#10B981)
- Accent: Purple (#8B5CF6)
- Success: Emerald (#10B981)
- Warning: Yellow (#F59E0B)
- Error: Red (#EF4444)

### Dark Mode
Dark mode preferences are automatically saved and persist across sessions.

## Browser Compatibility

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Data Storage

All data is stored locally in your browser using localStorage. This means:
- Data persists across browser sessions
- No server required
- Data is private to your device
- Export functions available for backup

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues or questions, please open an issue on the GitHub repository.