// Mock API for student result data

const studentResultData = {
  studentInfo: {
    name: "Alex Doe",
    rollNumber: "AD2023001",
    department: "Computer Science",
    year: "3rd Year",
    class: "A",
    profilePic: "https://via.placeholder.com/150", // Optional profile picture
  },
  courseDetails: {
    courseName: "Advanced Web Development",
    subjectCode: "CS304",
    examType: "Final Exam",
  },
  marks: [
    { subject: 'Data Structures', marksObtained: 85, maxMarks: 100 },
    { subject: 'Algorithms', marksObtained: 92, maxMarks: 100 },
    { subject: 'Database Systems', marksObtained: 78, maxMarks: 100 },
    { subject: 'Operating Systems', marksObtained: 88, maxMarks: 100 },
    { subject: 'Networks', marksObtained: 76, maxMarks: 100 },
  ],
  performanceSummary: {
    totalMarksObtained: 419,
    totalMaxMarks: 500,
    percentage: 83.8,
    grade: "A",
    gpa: "3.8",
    status: "Pass",
    rank: 5, // Optional
  },
  gamification: {
    xpGained: 1500,
    badges: ["Top Performer", "Consistent Learner"],
    level: 12,
    progress: 60, // Percentage to next level
  },
  performanceTrend: [
    { semester: 'Sem 1', percentage: 75 },
    { semester: 'Sem 2', percentage: 78 },
    { semester: 'Sem 3', percentage: 82 },
    { semester: 'Sem 4', percentage: 80 },
    { semester: 'Sem 5', percentage: 85 },
    { semester: 'Sem 6', percentage: 83.8 },
  ],
};

export const getStudentResult = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(studentResultData);
    }, 1000); // Simulate network delay
  });
};
