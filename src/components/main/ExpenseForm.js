import React, { useState } from 'react';
import { addExpense, updateExpense } from '../../api/api';

const initialFormState = { amount: '', category: 'Food', note: '', date: new Date().toISOString().split('T')[0] };

const ExpenseForm = ({ onExpenseAdded, currentExpense }) => {
    const [formData, setFormData] = useState(currentExpense || initialFormState);
    const [error, setError] = useState('');

    const isEditing = !!currentExpense;

    React.useEffect(() => {
        setFormData(currentExpense || initialFormState);
    }, [currentExpense]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { amount, category, date } = formData;
        if (!amount || !category || !date) {
            setError('Amount, Category, and Date are required.');
            return;
        }

        try {
            if (isEditing) {
                await updateExpense(formData._id, formData);
            } else {
                await addExpense(formData);
            }
            onExpenseAdded();
            if (!isEditing) setFormData(initialFormState);
        } catch (err) {
            setError('Failed to save expense.');
            console.error(err);
        }
    };

    return (
        <div className="expense-form-card card">
            <h3>{isEditing ? 'Edit Expense' : 'Add New Expense'}</h3>
            <form onSubmit={handleSubmit}>
                {error && <p className="error-message">{error}</p>}
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="amount">Amount ($)</label>
                        <input type="number" id="amount" name="amount" value={formData.amount} onChange={handleChange} required step="0.01" min="0.01" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="date">Date</label>
                        <input type="date" id="date" name="date" value={new Date(formData.date).toISOString().split('T')[0]} onChange={handleChange} required />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select id="category" name="category" value={formData.category} onChange={handleChange} required>
                        <option value="Food">Food</option>
                        <option value="Transport">Transport</option>
                        <option value="Utilities">Utilities</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="note">Note (Optional)</label>
                    <input type="text" id="note" name="note" value={formData.note} onChange={handleChange} />
                </div>

                <button type="submit" className="btn btn-success">
                    {isEditing ? 'Update Expense' : 'Add Expense'}
                </button>
            </form>
        </div>
    );
};

export default ExpenseForm;