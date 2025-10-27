import React from 'react';

const AIInsightCard = ({ insight, isDetailed = false }) => {
    return (
        <div className={`ai-insight-card card ${isDetailed ? 'detailed-card' : 'simple-card'}`}>
            <h4 className="insight-title">✨ AI Insight {isDetailed ? 'and Feedback' : ''}</h4>
            <p className="insight-text">{insight}</p>
        </div>
    );
};

export default AIInsightCard;