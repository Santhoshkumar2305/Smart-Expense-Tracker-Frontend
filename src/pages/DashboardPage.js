import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import PieChart from '../components/charts/PieChart';
import BarChart from '../components/charts/BarChart';
import AIInsightCard from '../components/ui/AIInsightCard';
import { getExpenses, getAIFeedback } from '../api/api';
import { processChartData } from '../utils/chartUtils';

const DashboardPage = () => {
    const [expenses, setExpenses] = useState([]);
    const [chartFilter, setChartFilter] = useState('month');
    const [aiFeedback, setAiFeedback] = useState("Analyzing your spending for detailed feedback...");
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchExpenses = useCallback(async () => {
        try {
            const res = await getExpenses();
            setExpenses(res.data.expenses);
            setLoading(false);
            return res.data.expenses;
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    }, []);

    const fetchAIFeedback = useCallback(async (allExpenses) => {
        if (allExpenses.length === 0) {
            setAiFeedback("No expenses recorded yet. Start tracking to receive detailed AI feedback.");
            return;
        }

        const expenseDataString = allExpenses.slice(0, 50).map(e => (
            `{date: "${new Date(e.date).toISOString().split('T')[0]}", category: "${e.category}", amount: ${e.amount}}`
        )).join(', ');

        try {
            const prompt = `Analyze the following sample expense data (total of ${allExpenses.length} records) and provide simple and short, actionable feedback and suggestions based on spending patterns and categories. Focus on key areas where the user can save money. Data: [${expenseDataString}] (don't use bold words)`;
            const res = await getAIFeedback({ prompt });
            setAiFeedback(res.data.insight);
        } catch (error) {
            console.error("AI Feedback Error:", error);
            setAiFeedback("Detailed AI feedback is currently unavailable due to an API error. Check your spending charts!");
        }
    }, []);

    useEffect(() => {
        fetchExpenses().then(data => {
            if (data) {
                fetchAIFeedback(data);
            }
        });
    }, [fetchExpenses, fetchAIFeedback]);

    const { pieData, barData } = processChartData(expenses, chartFilter);

    if (loading) return <div className="loading-screen">Loading Dashboard...</div>;

    return (
        <div className="page-container dashboard-page">
            <Header title="Spending Analysis Dashboard" />
            <button onClick={() => navigate('/expenses')} className="btn btn-secondary back-btn">
                ← Back to Expenses
            </button>

            <div className="dashboard-charts">
                <div className="chart-card">
                    <h3>Category Distribution (All Time)</h3>
                    <div className="chart-wrapper"><PieChart data={pieData} /></div>
                </div>

                <div className="chart-card">
                    <h3>Expense Trends</h3>
                    <div className="filter-group">
                        <button onClick={() => setChartFilter('week')} className={`btn btn-small ${chartFilter === 'week' ? 'active' : ''}`}>This Week</button>
                        <button onClick={() => setChartFilter('month')} className={`btn btn-small ${chartFilter === 'month' ? 'active' : ''}`}>This Month</button>
                        <button onClick={() => setChartFilter('overall')} className={`btn btn-small ${chartFilter === 'overall' ? 'active' : ''}`}>Overall</button>
                    </div>
                    <div className="chart-wrapper"><BarChart data={barData} filter={chartFilter} /></div>
                </div>
            </div>

            <div className="ai-feedback-section card">
                <h3>Detailed AI Feedback</h3>
                <AIInsightCard insight={aiFeedback} isDetailed={true} />
            </div>
        </div>
    );
};

export default DashboardPage;