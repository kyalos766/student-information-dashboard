import Sidebar from "../components/Sidebar";
import StudentTable from "../components/StudentTable";

export default function Students() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px" }}>
        <h1>Students</h1>
        <StudentTable />
      </div>
    </div>
  );
}