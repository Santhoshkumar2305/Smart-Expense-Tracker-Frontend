
const getStartOfWeek = (date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
};

const getStartOfMonth = (date) => {
    const d = new Date(date);
    return new Date(d.getFullYear(), d.getMonth(), 1);
};


export const processChartData = (expenses, filter) => {
    const categoryTotals = expenses.reduce((acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
        return acc;
    }, {});

    const pieData = {
        labels: Object.keys(categoryTotals),
        values: Object.values(categoryTotals),
    };

    let filteredExpenses = expenses;
    let labels = [];
    let values = [];

    const now = new Date();

    if (filter === 'week') {
        const startOfWeek = getStartOfWeek(now);
        filteredExpenses = expenses.filter(e => new Date(e.date) >= startOfWeek);
        
        const dayMap = {};
        for (let i = 0; i < 7; i++) {
            const date = new Date(startOfWeek);
            date.setDate(startOfWeek.getDate() + i);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            dayMap[dayName] = 0;
        }

        filteredExpenses.forEach(e => {
            const dayName = new Date(e.date).toLocaleDateString('en-US', { weekday: 'short' });
            dayMap[dayName] = (dayMap[dayName] || 0) + e.amount;
        });

        labels = Object.keys(dayMap);
        values = Object.values(dayMap);

    } else if (filter === 'month') {
        const startOfMonth = getStartOfMonth(now);
        filteredExpenses = expenses.filter(e => new Date(e.date) >= startOfMonth);

        const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        const dailyMap = {};
        for (let i = 1; i <= daysInMonth; i++) {
            dailyMap[i] = 0;
        }

        filteredExpenses.forEach(e => {
            const day = new Date(e.date).getDate();
            dailyMap[day] = (dailyMap[day] || 0) + e.amount;
        });

        labels = Object.keys(dailyMap);
        values = Object.values(dailyMap);

    } else if (filter === 'overall') {
        const monthlyTotals = expenses.reduce((acc, expense) => {
            const date = new Date(expense.date);
            const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
            acc[key] = (acc[key] || 0) + expense.amount;
            return acc;
        }, {});
        
        labels = Object.keys(monthlyTotals).sort().map(key => {
            const [year, month] = key.split('-');
            return new Date(year, month - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        });
        values = Object.keys(monthlyTotals).sort().map(key => monthlyTotals[key]);
    }

    const barData = { labels, values };

    return { pieData, barData };
};