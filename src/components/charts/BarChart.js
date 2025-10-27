import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChart = ({ data, filter }) => {
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'top' },
            title: { display: true, text: `Expense Trend: ${filter.charAt(0).toUpperCase() + filter.slice(1)}` },
        },
        scales: {
            y: { beginAtZero: true },
        }
    };

    const chartData = {
        labels: data.labels,
        datasets: [{
            label: 'Total Expenses',
            data: data.values,
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1,
        }],
    };

    return <Bar data={chartData} options={options} />;
};

export default BarChart;