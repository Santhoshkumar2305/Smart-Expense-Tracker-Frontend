import React, { useState } from 'react';

const BudgetTracker = ({ budget, expenses, onBudgetSet }) => {
    const [newBudget, setNewBudget] = useState(budget);
    const [isEditing, setIsEditing] = useState(false);

    const totalSpent = expenses
        .filter(e => new Date(e.date).getMonth() === new Date().getMonth())
        .reduce((acc, expense) => acc + expense.amount, 0);

    const remainingBudget = budget - totalSpent;
    const isExceeded = remainingBudget < 0 && budget > 0;

    const handleSet = () => {
        if (newBudget >= 0) {
            onBudgetSet(newBudget);
            setIsEditing(false);
        }
    };

    const progressPercentage = budget > 0 ? (totalSpent / budget) * 100 : 0;
    const progressBarWidth = Math.min(progressPercentage, 100);

    return (
        <div className={`budget-tracker card ${isExceeded ? 'exceeded' : ''}`}>
            <h3>Monthly Budget</h3>
            <div className="budget-summary">
                <p>Total Budget: <span className="budget-value">${budget.toFixed(2)}</span></p>
                <p>Spent This Month: <span className="spent-value">${totalSpent.toFixed(2)}</span></p>
                <p className={`remaining-value ${isExceeded ? 'exceeded-text' : ''}`}>
                    Remaining: ${remainingBudget.toFixed(2)}
                </p>
            </div>

            <div className="budget-progress">
                <div className="progress-bar-container">
                    <div
                        className="progress-bar"
                        style={{ width: `${progressBarWidth}%`, backgroundColor: isExceeded ? '#dc3545' : '#28a745' }}
                    ></div>
                </div>
                <p className="progress-text">{progressPercentage.toFixed(0)}% of budget used</p>
            </div>

            <div className="budget-edit">
                {isEditing ? (
                    <>
                        <input
                            type="number"
                            value={newBudget}
                            onChange={(e) => setNewBudget(Number(e.target.value))}
                            min="0"
                            step="10"
                            className="budget-input"
                        />
                        <button className="btn btn-success btn-small" onClick={handleSet}>Save</button>
                        <button className="btn btn-secondary btn-small" onClick={() => setIsEditing(false)}>Cancel</button>
                    </>
                ) : (
                    <button className="btn btn-info btn-small" onClick={() => { setNewBudget(budget); setIsEditing(true); }}>
                        Set/Update Budget
                    </button>
                )}
            </div>
        </div>
    );
};

export default BudgetTracker;