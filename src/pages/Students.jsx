import { useState } from "react";
import { Box, MenuItem, TextField } from "@mui/material";
import { classes, students } from "../data/schoolData";
import PageHeader from "../components/PageHeader";
import StudentTable from "../components/studentTable";

export default function Students() {
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");

  const classOptions = ["All", ...classes.map((item) => item.name)];

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.admissionNo.toLowerCase().includes(search.toLowerCase()) ||
      student.guardian.toLowerCase().includes(search.toLowerCase());
    const matchesClass = selectedClass === "All" || student.className === selectedClass;
    return matchesSearch && matchesClass;
  });

  return (
    <>
      <PageHeader
        title="Students"
        subtitle="Search, filter, and review student academic, attendance, guardian, fee, and exam information."
      />
      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        <TextField
          label="Search students"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          sx={{ minWidth: 280, flex: 1 }}
          size="small"
          placeholder="Name, admission number, or guardian"
        />
        <TextField
          select
          label="Class"
          value={selectedClass}
          onChange={(event) => setSelectedClass(event.target.value)}
          sx={{ minWidth: 180 }}
          size="small"
        >
          {classOptions.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      <StudentTable students={filteredStudents} />
    </>
  );
}
