import React from 'react';
import { Bar } from 'react-chartjs-2';
import './Attendance.css';

const Attendance = ({ attendanceData }) => {
  return (
    <div className="attendance-container">
      <h1>Attendance History</h1>
      <div className="attendance-chart">
        <Bar 
          data={{
            labels: attendanceData.labels,
            datasets: [{
              label: 'Attendance %',
              data: attendanceData.data,
              backgroundColor: '#fbb6ce',
              borderColor: '#fb7185',
              borderWidth: 1
            }]
          }}
          options={{
            responsive: true,
            plugins: {
              legend: { display: false },
              title: { display: false }
            },
            scales: {
              y: {
                beginAtZero: true,
                max: 100
              }
            }
          }}
        />
      </div>
    </div>
  );
};

export default Attendance;
