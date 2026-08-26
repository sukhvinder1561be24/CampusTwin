import { useEffect, useState } from "react";
import StudentLayout from "../../../layouts/StudentLayOut";
import StatCard from "../../../components/StatCard";
import api from "../../../services/Api";
import { studentStats } from "../../../data/mockData";
import { useAuth } from "../../../context/AuthContext";

function StudentDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(studentStats);
  const [live, setLive] = useState(false);

  useEffect(() => {
    api
      .get("/users/dashboard")
      .then(({ data }) => {
        setStats({
          attendance: data.attendancePercent ?? studentStats.attendance,
          upcomingEvents: studentStats.upcomingEvents, // Ch.6 endpoint not wired here yet
          applications: studentStats.applications, // Ch.10 endpoint not wired here yet
          achievements: (data.badges || []).length || studentStats.achievements,
        });
        setLive(true);
      })
      .catch(() => setLive(false));
  }, []);

  return (
    <StudentLayout>
      <h1>Hey {user?.name?.split(" ")[0] || "there"}, here's your week.</h1>
      <p className="page-subtitle">
        {live ? "Live data from the backend." : "Showing sample data — start the backend to see live numbers."}
      </p>

      <div className="stats-grid">
        <StatCard icon="📋" title="Attendance" value={`${stats.attendance}%`} />
        <StatCard icon="📅" title="Upcoming Events" value={stats.upcomingEvents} />
        <StatCard icon="💼" title="Applications" value={stats.applications} />
        <StatCard icon="🎖️" title="Achievements" value={stats.achievements} />
      </div>
    </StudentLayout>
  );
}

export default StudentDashboard;
