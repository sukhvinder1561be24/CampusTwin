import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function StudentSidebar() {

  const navigate = useNavigate();
  const { logout } = useAuth();

  const menu = [
    ["📊", "Dashboard", "/student/dashboard"],
    ["🛒", "Marketplace", "/student/marketplace"],
    ["🔍", "Lost & Found", "/student/lost-found"],
    ["📅", "Events", "/student/events"],
    ["🏆", "Clubs", "/student/clubs"],
    ["📢", "Complaints", "/student/complaints"],
    ["👥", "Study Groups", "/student/study-groups"],
    ["💡", "Skill Exchange", "/student/skills"],
    ["🤫", "Confessions", "/student/confessions"],
    ["💬", "Chat", "/student/chat"],
    ["💼", "Placements", "/student/placements"],
    ["📋", "Attendance", "/student/attendance"],
    ["🪪", "Digital ID", "/student/digital-id"],
    ["🗺️", "Campus Map", "/student/map"],
    ["🎖️", "Achievements", "/student/achievements"],
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">

        <div className="sidebar-logo-icon">
          C
        </div>

        <div>
          <h2>CampusConnect</h2>
          <span>360</span>
        </div>

      </div>

      <div className="role-badge student-badge">
        STUDENT
      </div>

      <div className="menu">

        {menu.map(([icon, name, path]) => (

          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              isActive
                ? "menu-item active"
                : "menu-item"
            }
          >

            <span>{icon}</span>

            <span>{name}</span>

          </NavLink>

        ))}

      </div>

      <div className="sidebar-bottom">

        <button
          className="menu-item logout"
          onClick={() => { logout(); navigate("/"); }}
        >
          🚪
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default StudentSidebar;