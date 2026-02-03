import Sidebar from "../components/Sidebar";
import { useParams } from "react-router-dom";
import { students } from "../data/students";
import { useState } from "react";
import { Tabs, Tab, Box, Typography } from "@mui/material";

export default function StudentProfile() {
  const { id } = useParams(); // get student ID from URL
  const student = students.find(s => s.id === parseInt(id));
  const [activeTab, setActiveTab] = useState(0);

  if (!student) {
    return <h2>Student not found</h2>;
  }

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px" }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          {student.name}'s Profile
        </Typography>

        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
          <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
            <Tab label="Personal Info" />
            <Tab label="Academic Info" />
            <Tab label="Attendance" />
          </Tabs>
        </Box>

        {/* Tab Content */}
        {activeTab === 0 && (
          <Box>
            <Typography variant="h6">Personal Info</Typography>
            <Typography>Name: {student.name}</Typography>
            <Typography>Grade: {student.grade}</Typography>
            <Typography>Contact: {student.contact}</Typography>
          </Box>
        )}

        {activeTab === 1 && (
          <Box>
            <Typography variant="h6">Academic Info</Typography>
            <Typography>Subjects: Math, English, Science</Typography>
            <Typography>Performance: Average</Typography>
          </Box>
        )}

        {activeTab === 2 && (
          <Box>
            <Typography variant="h6">Attendance</Typography>
            <Typography>Days Present: 85%</Typography>
            <Typography>Days Absent: 15%</Typography>
          </Box>
        )}
      </div>
    </div>
  );
}