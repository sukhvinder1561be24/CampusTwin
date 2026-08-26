import { useState } from "react";
import TeacherLayout from "../../../layouts/TeacherLayOut";
import StatCard from "../../../components/StatCard";
import { teacherStats } from "../../../data/mockData";
import { useAuth } from "../../../context/AuthContext";

function TeacherDashboard() {
  const { user } = useAuth();
  const [stats] = useState(teacherStats); // Phase 2: replace with a live fetch, same pattern as AdminDashboard

  return (
    <TeacherLayout>
      <h1>Welcome, {user?.name || "Professor"}.</h1>
      <p className="page-subtitle">Showing sample data for now.</p>

      <div className="stats-grid">
        <StatCard icon="📚" title="Sections" value={stats.classes} />
        <StatCard icon="👨‍🎓" title="Students Taught" value={stats.students} />
        <StatCard icon="📋" title="Avg. Attendance" value={`${stats.attendance}%`} />
        <StatCard icon="📝" title="Assignments" value={stats.assignments} />
      </div>
    </TeacherLayout>
  );
}

export default TeacherDashboard;
