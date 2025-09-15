// Mock API service for student data
export const studentAPI = {
  // Simulate API call with delay
  fetchStudentData: async (studentId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: studentId || "STU2024001",
          name: "John Doe",
          email: "john.doe@university.edu",
          riskLevel: "medium",
          riskScore: 35,
          xpPoints: 1250,
          courseCompletion: 68,
          attendanceRate: 75,
          assignmentSubmission: 80,
          badges: [
            { id: 1, name: "Attendance Star", icon: "⭐", earned: true },
            { id: 2, name: "Assignment Hero", icon: "🏆", earned: true },
            { id: 3, name: "Quiz Master", icon: "🎯", earned: false },
            { id: 4, name: "Perfect Week", icon: "💯", earned: false }
          ],
          recentActivity: [
            { id: 1, title: "Assignment submitted", time: "2 hours ago", icon: "📝" },
            { id: 2, title: "Quiz completed", time: "1 day ago", icon: "✅" },
            { id: 3, title: "Badge earned: Assignment Hero", time: "2 days ago", icon: "🏆" }
          ],
          progressData: {
            weekly: [65, 70, 68, 75, 72, 78, 75],
            monthly: [70, 72, 68, 75, 73, 76],
            subjects: [
              { name: "Mathematics", progress: 85 },
              { name: "Physics", progress: 72 },
              { name: "Chemistry", progress: 68 },
              { name: "Computer Science", progress: 92 }
            ]
          },
          riskFactors: {
            attendance: { value: 75, status: "warning" },
            assignments: { value: 80, status: "good" },
            engagement: { value: 65, status: "warning" },
            performance: { value: 78, status: "good" }
          }
        });
      }, 1000); // Simulate network delay
    });
  },

  // Fetch progress analytics
  fetchProgressAnalytics: async (studentId, timeframe = "weekly") => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = {
          weekly: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
              label: "Daily Progress",
              data: [65, 70, 68, 75, 72, 78, 75],
              borderColor: "#ff6b9d",
              backgroundColor: "rgba(255, 107, 157, 0.1)",
              tension: 0.4
            }]
          },
          monthly: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [{
              label: "Monthly Progress",
              data: [70, 72, 68, 75, 73, 76],
              borderColor: "#ff6b9d",
              backgroundColor: "rgba(255, 107, 157, 0.1)",
              tension: 0.4
            }]
          }
        };
        resolve(data[timeframe]);
      }, 500);
    });
  },

  // Fetch risk assessment data
  fetchRiskAssessment: async (studentId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          overall: 35,
          factors: {
            labels: ["Attendance", "Assignments", "Engagement", "Performance"],
            datasets: [{
              label: "Risk Factors",
              data: [25, 20, 35, 22],
              backgroundColor: [
                "#ff6b9d",
                "#c44569",
                "#f39c12",
                "#3498db"
              ]
            }]
          }
        });
      }, 500);
    });
  }
};
