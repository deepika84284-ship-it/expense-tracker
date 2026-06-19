import React from 'react';

function ExpenseList({ expenses, onDelete }) {
  // Safe array conversion protection block
  const safeExpenses = Array.isArray(expenses) ? expenses : [];

  if (safeExpenses.length === 0) {
    return <p style={{ textAlign: 'center', color: '#666' }}>No expenses found.</p>;
  }

  return (
    <div className="expense-list" style={{ marginTop: '20px' }}>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {safeExpenses.map((expense) => (
          <li
            key={expense._id || expense.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              borderBottom: '1px solid #ccc',
              marginBottom: '5px',
              backgroundColor: '#f9f9f9',
              borderRadius: '4px'
            }}
          >
            <span>
              <strong>{expense.title}</strong> - ₹{expense.amount}{' '}
              <span style={{ fontSize: '12px', color: '#888' }}>({expense.category})</span>
            </span>
            <button
              onClick={() => onDelete(expense._id || expense.id)}
              style={{
                backgroundColor: '#ff4d4d',
                color: 'white',
                border: 'none',
                padding: '5px 10px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;