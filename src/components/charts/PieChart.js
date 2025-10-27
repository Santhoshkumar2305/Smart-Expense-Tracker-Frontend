import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const PIE_COLORS = [
    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'
];

const PieChart = ({ data }) => {
    const chartData = {
        labels: data.labels,
        datasets: [{
            data: data.values,
            backgroundColor: data.labels.map((_, i) => PIE_COLORS[i % PIE_COLORS.length]),
            hoverBackgroundColor: data.labels.map((_, i) => PIE_COLORS[i % PIE_COLORS.length]),
        }]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'right' },
            tooltip: { callbacks: { label: (context) => `${context.label}: $${context.formattedValue}` } }
        }
    };

    return <Pie data={chartData} options={options} />;
};

export default PieChart;