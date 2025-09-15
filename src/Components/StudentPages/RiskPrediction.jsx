import React, { useState, useEffect } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import './RiskPrediction.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const RiskPrediction = () => {
  const [predictionData, setPredictionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedCard, setExpandedCard] = useState(null);

  useEffect(() => {
    const fetchPredictionData = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockData = {
          riskScore: 65,
          riskLevel: "medium",
          probability: "65%",
          attendanceTrend: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [{
              label: "Attendance %",
              data: [95, 88, 82, 75, 70, 68],
              borderColor: "#ef4444",
              backgroundColor: "rgba(239, 68, 68, 0.1)",
              tension: 0.4,
              fill: true
            }]
          },
          marksTrend: {
            labels: ["Test 1", "Test 2", "Test 3", "Test 4", "Test 5", "Test 6"],
            datasets: [{
              label: "Marks",
              data: [85, 82, 78, 75, 72, 70],
              backgroundColor: "rgba(239, 68, 68, 0.8)",
              borderColor: "#ef4444",
              borderWidth: 2
            }]
          },
          riskFactors: {
            labels: ["Attendance", "Academic Performance", "Engagement", "Financial Status"],
            datasets: [{
              data: [30, 25, 20, 25],
              backgroundColor: [
                "#ef4444",
                "#f59e0b",
                "#3b82f6",
                "#8b5cf6"
              ],
              borderWidth: 0
            }]
          },
          explainableReasons: [
            {
              id: 1,
              category: "Attendance",
              severity: "high",
              reason: "Low attendance in 2 subjects",
              details: "Mathematics: 65%, Physics: 68%",
              impact: "High impact on dropout risk",
              suggestion: "Improve attendance to above 75%"
            },
            {
              id: 2,
              category: "Academic",
              severity: "medium",
              reason: "Declining test scores in last 3 exams",
              details: "Average dropped from 85% to 70%",
              impact: "Medium impact on dropout risk",
              suggestion: "Seek academic support or tutoring"
            },
            {
              id: 3,
              category: "Financial",
              severity: "medium",
              reason: "Irregular fee payment detected",
              details: "2 late payments in current semester",
              impact: "Medium impact on dropout risk",
              suggestion: "Contact financial aid office"
            },
            {
              id: 4,
              category: "Engagement",
              severity: "low",
              reason: "Low participation in extracurricular activities",
              details: "No club memberships or activities",
              impact: "Low impact on dropout risk",
              suggestion: "Join student clubs or activities"
            }
          ],
          recommendations: [
            {
              id: 1,
              title: "Improve Attendance",
              priority: "high",
              actions: [
                "Set daily reminders for classes",
                "Identify and address attendance barriers",
                "Communicate with professors about absences"
              ]
            },
            {
              id: 2,
              title: "Academic Support",
              priority: "high",
              actions: [
                "Schedule tutoring sessions",
                "Form study groups with classmates",
                "Visit professors during office hours"
              ]
            },
            {
              id: 3,
              title: "Financial Planning",
              priority: "medium",
              actions: [
                "Meet with financial aid counselor",
                "Explore scholarship opportunities",
                "Set up automatic payment reminders"
              ]
            }
          ]
        };
        
        setPredictionData(mockData);
      } catch (err) {
        console.error('Error fetching prediction data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPredictionData();
  }, []);

  const getRiskConfig = (riskLevel) => {
    const configs = {
      low: { color: '#22c55e', bgColor: 'rgba(34, 197, 94, 0.1)', icon: '🟢' },
      medium: { color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.1)', icon: '🟡' },
      high: { color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.1)', icon: '🔴' }
    };
    return configs[riskLevel] || configs.medium;
  };

  const getSeverityColor = (severity) => {
    const colors = {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#22c55e'
    };
    return colors[severity] || '#6b7280';
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#000000' }
      }
    },
    scales: {
      x: {
        ticks: { color: '#000000' },
        grid: { color: 'rgba(0, 0, 0, 0.1)' }
      },
      y: {
        ticks: { color: '#000000' },
        grid: { color: 'rgba(0, 0, 0, 0.1)' }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#000000' }
      }
    }
  };

  if (loading) {
    return (
      <div className="risk-prediction">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Analyzing risk factors...</p>
        </div>
      </div>
    );
  }

  if (!predictionData) return null;

  const riskConfig = getRiskConfig(predictionData.riskLevel);

  return (
    <div className="risk-prediction">
      <div className="prediction-header">
        <h1>Risk Prediction Analysis</h1>
        <p>AI-powered dropout risk assessment and recommendations</p>
      </div>

      <div className="prediction-content">
        
        {/* Risk Score Overview */}
        <div className="prediction-card risk-overview-card">
          <h2>Dropout Risk Assessment</h2>
          <div className="risk-overview">
            <div className="risk-score-display">
              <div 
                className="risk-circle"
                style={{ borderColor: riskConfig.color }}
              >
                <span className="risk-percentage">{predictionData.probability}</span>
                <span className="risk-label">Dropout Risk</span>
              </div>
            </div>
            <div className="risk-details">
              <div className="risk-level-badge" style={{ backgroundColor: riskConfig.bgColor, color: riskConfig.color }}>
                {riskConfig.icon} {predictionData.riskLevel.toUpperCase()} RISK
              </div>
              <p className="risk-description">
                Based on current patterns, you have a {predictionData.probability} probability of dropout risk. 
                This assessment considers multiple factors including attendance, academic performance, and engagement levels.
              </p>
            </div>
          </div>
        </div>

        {/* Risk Factors Breakdown */}
        <div className="prediction-card factors-card">
          <h2>Risk Factors Breakdown</h2>
          <div className="factors-content">
            <div className="chart-container">
              <Doughnut data={predictionData.riskFactors} options={doughnutOptions} />
            </div>
            <div className="factors-legend">
              {predictionData.riskFactors.labels.map((label, index) => (
                <div key={label} className="factor-item">
                  <div 
                    className="factor-color"
                    style={{ backgroundColor: predictionData.riskFactors.datasets[0].backgroundColor[index] }}
                  ></div>
                  <span className="factor-label">{label}</span>
                  <span className="factor-percentage">{predictionData.riskFactors.datasets[0].data[index]}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trends */}
        <div className="trends-grid">
          <div className="prediction-card trend-card">
            <h2>Attendance Trend</h2>
            <div className="chart-container">
              <Line data={predictionData.attendanceTrend} options={chartOptions} />
            </div>
          </div>
          
          <div className="prediction-card trend-card">
            <h2>Academic Performance Trend</h2>
            <div className="chart-container">
              <Bar data={predictionData.marksTrend} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Explainable AI Reasons */}
        <div className="prediction-card reasons-card">
          <h2>Why This Prediction? (Explainable AI)</h2>
          <div className="reasons-list">
            {predictionData.explainableReasons.map(reason => (
              <div key={reason.id} className="reason-item">
                <div className="reason-header" onClick={() => setExpandedCard(expandedCard === reason.id ? null : reason.id)}>
                  <div className="reason-main">
                    <div 
                      className="severity-indicator"
                      style={{ backgroundColor: getSeverityColor(reason.severity) }}
                    ></div>
                    <div className="reason-info">
                      <span className="reason-category">{reason.category}</span>
                      <span className="reason-text">{reason.reason}</span>
                    </div>
                  </div>
                  <div className="expand-icon">
                    {expandedCard === reason.id ? '−' : '+'}
                  </div>
                </div>
                
                {expandedCard === reason.id && (
                  <div className="reason-details">
                    <div className="detail-item">
                      <strong>Details:</strong> {reason.details}
                    </div>
                    <div className="detail-item">
                      <strong>Impact:</strong> {reason.impact}
                    </div>
                    <div className="detail-item">
                      <strong>Suggestion:</strong> {reason.suggestion}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="prediction-card recommendations-card">
          <h2>Next Steps & Recommendations</h2>
          <div className="recommendations-list">
            {predictionData.recommendations.map(rec => (
              <div key={rec.id} className="recommendation-item">
                <div className="recommendation-header">
                  <h3>{rec.title}</h3>
                  <span className={`priority-badge ${rec.priority}`}>
                    {rec.priority.toUpperCase()} PRIORITY
                  </span>
                </div>
                <ul className="action-list">
                  {rec.actions.map((action, index) => (
                    <li key={index}>{action}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default RiskPrediction;
