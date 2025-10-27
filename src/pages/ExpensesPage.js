import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import ExpenseForm from '../components/main/ExpenseForm';
import ExpenseList from '../components/main/ExpenseList';
import BudgetTracker from '../components/main/BudgetTracker';
import AIInsightCard from '../components/ui/AIInsightCard';
import { getExpenses, getAIInsight, setBudget } from '../api/api';

const getMonthlyTotal = (expenses) => {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    return expenses
        .filter(e => new Date(e.date) >= startOfMonth)
        .reduce((acc, expense) => acc + expense.amount, 0);
};

const ExpensesPage = () => {
    const [expenses, setExpenses] = useState([]);
    const [budget, setBudgetState] = useState(0);
    const [aiInsight, setAiInsight] = useState("Loading your personalized insight...");
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchExpenses = useCallback(async () => {
        try {
            const res = await getExpenses();
            setExpenses(res.data.expenses);
            setBudgetState(res.data.budget);
            setLoading(false);
            return { expenses: res.data.expenses, budget: res.data.budget };
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    }, []);

    const fetchAIInsight = useCallback(async (currentExpenses, currentBudget) => {
        const totalSpent = getMonthlyTotal(currentExpenses);
        
        if (currentExpenses.length === 0) {
            setAiInsight("Start adding expenses to get your first insight!");
            return;
        }

        try {
            const prompt = `Analyze this user's monthly spending: ${totalSpent.toFixed(2)}. Their monthly budget is ${currentBudget.toFixed(2)}. Give a simple, encouraging, and actionable single-sentence summary.`;
            const res = await getAIInsight({ prompt });
            setAiInsight(res.data.insight);
        } catch (error) {
            console.error("AI Insight Error:", error);
            const percentage = currentBudget > 0 ? ((totalSpent / currentBudget) * 100).toFixed(0) : '0';
            setAiInsight(`You have spent $${totalSpent.toFixed(2)} this month, which is ${percentage}% of your budget. Focus on your goal!`);
        }
    }, []);

    const handleExpenseChange = useCallback(() => {
        fetchExpenses().then(data => {
            if (data) {
                fetchAIInsight(data.expenses, data.budget);
            }
        });
    }, [fetchExpenses, fetchAIInsight]);

    useEffect(() => {
        handleExpenseChange();
    }, [handleExpenseChange]);

    const handleBudgetSet = async (newBudget) => {
        try {
            const res = await setBudget(newBudget);
            setBudgetState(res.data.budget);
            handleExpenseChange();
        } catch (err) {
            console.error("Budget update failed:", err);
        }
    };

    if (loading) return <div className="loading-screen">Loading...</div>;

    return (
        <div className="page-container expenses-page">
            <Header title="Smart Expense Tracker" />
            <div className="main-grid">
                <div className="left-panel">
                    <BudgetTracker budget={budget} expenses={expenses} onBudgetSet={handleBudgetSet} />
                    <AIInsightCard insight={aiInsight} />
                    <button onClick={() => navigate('/dashboard')} className="btn btn-primary analysis-btn">
                        View Analysis & AI Feedback
                    </button>
                    <ExpenseForm onExpenseAdded={handleExpenseChange} />
                </div>
                <div className="right-panel">
                    <ExpenseList expenses={expenses} onExpenseChange={handleExpenseChange} />
                </div>
            </div>
        </div>
    );
};

export default ExpensesPage;