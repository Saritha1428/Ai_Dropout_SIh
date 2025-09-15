import React, { useState, useEffect } from 'react';
import { getStudentResult } from '../../services/resultAPI';
import { Bar, Pie, Line } from 'react-chartjs-2';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  PointElement,
} from 'chart.js';
import './Result.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  PointElement
);

const Result = ({ profilePic }) => {
  const [resultData, setResultData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const data = await getStudentResult();
        setResultData(data);
      } catch (err) {
        setError('Failed to fetch result data.');
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, []);

  if (loading) {
    return <div className="loading-container">Loading...</div>;
  }

  if (error) {
    return <div className="error-container">{error}</div>;
  }

  if (!resultData) {
    return null;
  }

  const { studentInfo, courseDetails, marks, performanceSummary, gamification, performanceTrend } = resultData;

  const handleDownloadPdf = () => {
    const input = document.getElementById('result-page');
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF();
      pdf.addImage(imgData, 'PNG', 0, 0);
      pdf.save(`${studentInfo.name}_result.pdf`);
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${studentInfo.name}'s Result`,
        text: `Check out my result for ${courseDetails.courseName}`,
        url: window.location.href,
      })
        .then(() => console.log('Successful share'))
        .catch((error) => console.log('Error sharing', error));
    }
  };

  const barChartData = {
    labels: marks.map(m => m.subject),
    datasets: [
      {
        label: 'Marks Obtained',
        data: marks.map(m => m.marksObtained),
        backgroundColor: 'rgba(255, 107, 107, 0.8)',
        borderColor: 'rgba(255, 107, 107, 1)',
        borderWidth: 1,
      },
      {
        label: 'Maximum Marks',
        data: marks.map(m => m.maxMarks),
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderColor: 'rgba(255, 255, 255, 1)',
        borderWidth: 1,
      },
    ],
  };

  const lineChartData = {
    labels: performanceTrend.map(d => d.semester),
    datasets: [
      {
        label: 'Semester Percentage',
        data: performanceTrend.map(d => d.percentage),
        fill: false,
        borderColor: 'rgba(75, 192, 192, 1)',
        tension: 0.1,
      },
    ],
  };

  const pieChartData = {
    labels: marks.map(m => m.subject),
    datasets: [
      {
        label: 'Marks Distribution',
        data: marks.map(m => m.marksObtained),
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 206, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
            color: '#333',
        }
      },
      title: {
        display: false,
        text: 'Performance Analysis',
        color: '#333',
      },
    },
    scales: {
        y: {
            ticks: { color: '#333' }
        },
        x: {
            ticks: { color: '#333' }
        }
    }
  };

  return (
    <div className="result-container" id="result-page">
      <div className="result-card student-info-card">
        <div className="student-details">
          <img src={profilePic} alt="Student Profile" className="profile-pic" />
          <div>
            <h2>{studentInfo.name}</h2>
            <p><strong>Roll Number:</strong> {studentInfo.rollNumber}</p>
            <p><strong>Department:</strong> {studentInfo.department}</p>
            <p><strong>Year:</strong> {studentInfo.year} - Class {studentInfo.class}</p>
          </div>
        </div>
      </div>

      <div className="result-card course-details-card">
        <h3>{courseDetails.courseName} ({courseDetails.subjectCode})</h3>
        <p><strong>Exam Type:</strong> {courseDetails.examType}</p>
      </div>

      <div className="result-card marks-card">
        <h3>Marks Obtained</h3>
        <table className="marks-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Marks Obtained</th>
              <th>Maximum Marks</th>
            </tr>
          </thead>
          <tbody>
            {marks.map((subject, index) => (
              <tr key={index}>
                <td>{subject.subject}</td>
                <td>{subject.marksObtained}</td>
                <td>{subject.maxMarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="result-card performance-summary-card">
        <h3>Performance Summary</h3>
        <div className="summary-grid">
          <p><strong>Total Marks:</strong> {performanceSummary.totalMarksObtained} / {performanceSummary.totalMaxMarks}</p>
          <p><strong>Percentage:</strong> {performanceSummary.percentage}%</p>
          <p><strong>Grade:</strong> {performanceSummary.grade}</p>
          <p><strong>GPA:</strong> {performanceSummary.gpa}</p>
          <p><strong>Status:</strong> <span className={`status-${performanceSummary.status.toLowerCase()}`}>{performanceSummary.status}</span></p>
          <p><strong>Rank:</strong> {performanceSummary.rank}</p>
        </div>
      </div>

      <div className="result-card gamification-card">
        <h3>Gamification</h3>
        <p><strong>XP Gained:</strong> {gamification.xpGained}</p>
        <p><strong>Badges Earned:</strong> {gamification.badges.join(', ')}</p>
        <div className="progress-bar-container">
          <span>Level {gamification.level}</span>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${gamification.progress}%` }}></div>
          </div>
        </div>
      </div>

      <div className="result-card charts-card">
        <h3>Visual Performance</h3>
        <div className="charts-grid">
          <div className="chart-container">
            <Bar data={barChartData} options={chartOptions} />
          </div>
          <div className="chart-container">
            <Pie data={pieChartData} options={{
              ...chartOptions,
              plugins: {
                ...chartOptions.plugins,
                title: {
                  ...chartOptions.plugins.title,
                  text: 'Marks Distribution',
                },
              },
            }} />
          </div>
          <div className="chart-container line-chart-container">
            <Line data={lineChartData} options={{
                ...chartOptions,
                plugins: {
                    ...chartOptions.plugins,
                    title: {
                        ...chartOptions.plugins.title,
                        text: 'Performance Trend'
                    }
                }
            }} />
          </div>
        </div>
      </div>

      <div className="result-card actions-card">
        <h3>Actions</h3>
        <div className="actions-grid">
          <button onClick={handleDownloadPdf} className="action-button">Download PDF</button>
          <button onClick={handlePrint} className="action-button">Print Result</button>
          <button onClick={handleShare} className="action-button">Share</button>
        </div>
      </div>

    </div>
  );
};

export default Result;
