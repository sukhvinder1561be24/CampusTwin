import StudentSidebar from "../components/StudentSidebar";
import Navbar from "../components/Navbar";

function StudentLayout({ children }) {

  return (
    <div className="app-layout">

      <StudentSidebar />

      <div className="main-area">

        <Navbar />

        <main className="page-content">
          {children}
        </main>

      </div>

    </div>
  );
}

export default StudentLayout;