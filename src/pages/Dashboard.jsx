import Sidebar from "../components/Sidebar";
import SummaryCards from "../components/SummaryCards";
import StudentTable from "../components/StudentTable";

export default function Dashboard() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px" }}>
        <h1>Dashboard</h1>
        <SummaryCards />
        <StudentTable />
      </div>
    </div>
  );
}