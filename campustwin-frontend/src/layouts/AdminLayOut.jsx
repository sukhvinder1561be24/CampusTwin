import AdminSidebar from "../components/AdminSidebar";
import Navbar from "../components/Navbar";

function AdminLayout({ children }) {

  return (
    <div className="app-layout">

      <AdminSidebar />

      <div className="main-area">

        <Navbar />

        <main className="page-content">
          {children}
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;