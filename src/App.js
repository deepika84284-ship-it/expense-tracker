import React, { useState, useMemo } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import './App.css';

function App() {
  // Pure local state tracker - Zero backend dependency!
  const [expenses, setExpenses] = useState([
    { id: "1", title: "Welcome Expense", amount: 100, category: "Food" }
  ]);

  // Handle Add Expense locally
  const addExpense = (newExpenseData) => {
    const freshExpense = {
      id: Date.now().toString(),
      title: newExpenseData.title,
      amount: Number(newExpenseData.amount),
      category: newExpenseData.category || "Food"
    };
    setExpenses((prev) => [...prev, freshExpense]);
  };

  // Handle Delete Expense locally
  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  // Calculate Total safely
  const total = useMemo(() => {
    if (!Array.isArray(expenses)) return 0;
    return expenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [expenses]);

  return (
    <div className="app">
      <h1>💰 Expense Tracker</h1>
      <h2>Total: ₹{total}</h2>
      <ExpenseForm onAdd={addExpense} />
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </div>
  );
}

export default App;
