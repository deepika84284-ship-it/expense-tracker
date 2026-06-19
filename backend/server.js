const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Local system runtime database array
let localExpenses = [
  { id: "1", title: "Welcome Expense", amount: 100, category: "Food" }
];

// Get Expenses
app.get('/api/expenses', (req, res) => {
  res.json(localExpenses);
});

// Add Expense
app.post('/api/expenses', (req, res) => {
  const newExpense = {
    id: Date.now().toString(),
    title: req.body.title,
    amount: Number(req.body.amount),
    category: req.body.category
  };
  localExpenses.push(newExpense);
  res.status(201).json(newExpense);
});

// Delete Expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  localExpenses = localExpenses.filter(exp => exp.id !== id);
  res.json({ message: "Expense deleted successfully from local db" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Amazing! Local Server Mocking on port ${PORT} with Zero Cloud Dependency! ✅`);
});