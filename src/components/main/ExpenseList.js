import React, { useState } from 'react';
import { deleteExpense } from '../../api/api';
import ExpenseForm from './ExpenseForm';

const ExpenseList = ({ expenses, onExpenseChange }) => {
    const [editingExpense, setEditingExpense] = useState(null);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this expense?')) {
            try {
                await deleteExpense(id);
                onExpenseChange();
            } catch (err) {
                console.error('Failed to delete expense', err);
            }
        }
    };

    const handleEditClick = (expense) => {
        setEditingExpense(expense);
    };

    const handleUpdateComplete = () => {
        setEditingExpense(null);
        onExpenseChange();
    };

    if (expenses.length === 0) {
        return <div className="expense-list-container empty-list">No expenses recorded yet.</div>;
    }

    return (
        <div className="expense-list-container">
            <h2>Expense History</h2>
            {editingExpense && (
                <div className="edit-modal">
                    <ExpenseForm currentExpense={editingExpense} onExpenseAdded={handleUpdateComplete} />
                    <button className="btn btn-danger" onClick={() => setEditingExpense(null)}>Cancel Edit</button>
                </div>
            )}
            <div className="expense-card-grid">
                {expenses.map(expense => (
                    <div key={expense._id} className="expense-card">
                        <p className="expense-date">{new Date(expense.date).toLocaleDateString()}</p>
                        <h4 className="expense-category">{expense.category}</h4>
                        <p className="expense-amount">${expense.amount.toFixed(2)}</p>
                        <p className="expense-note">{expense.note || 'No note'}</p>
                        <div className="expense-actions">
                            <button className="btn btn-warning" onClick={() => handleEditClick(expense)}>Edit</button>
                            <button className="btn btn-danger" onClick={() => handleDelete(expense._id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ExpenseList;