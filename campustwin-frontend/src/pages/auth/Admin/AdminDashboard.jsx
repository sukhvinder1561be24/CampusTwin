import { useEffect, useState } from "react";
import AdminLayout from "../../../layouts/AdminLayOut";
import StatCard from "../../../components/StatCard";
import api from "../../../services/Api";
import { adminStats } from "../../../data/mockData";
import { useAuth } from "../../../context/AuthContext";

function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(adminStats); // start with mock data so the page never looks broken
  const [live, setLive] = useState(false);

  useEffect(() => {
    api
      .get("/analytics/overview")
      .then(({ data }) => {
        setStats({
          totalStudents: data.totalStudents,
          totalTeachers: data.totalFaculty,
          activeEvents: data.totalEvents,
          pendingComplaints: data.openComplaints,
        });
        setLive(true);
      })
      .catch(() => {
        // backend not running / not reachable yet — keep showing mock data
        setLive(false);
      });
  }, []);

  return (
    <AdminLayout>
      <h1>Campus, at a glance.</h1>
      <p className="page-subtitle">
        {live ? "Live data from the backend." : "Showing sample data — start the backend to see live numbers."}
      </p>

      <div className="stats-grid">
        <StatCard icon="👨‍🎓" title="Total Students" value={stats.totalStudents} />
        <StatCard icon="👨‍🏫" title="Total Teachers" value={stats.totalTeachers} />
        <StatCard icon="📅" title="Active Events" value={stats.activeEvents} />
        <StatCard icon="📢" title="Pending Complaints" value={stats.pendingComplaints} />
      </div>

      <p style={{ marginTop: "2rem", color: "#888" }}>
        Logged in as {user?.name} ({user?.role}).
      </p>
    </AdminLayout>
  );
}

export default AdminDashboard;
