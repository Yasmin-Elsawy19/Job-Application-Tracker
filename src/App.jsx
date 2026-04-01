import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./components/Dashboard";
import ApplicationsTable from "./components/ApplicationsTable";
import WeeklyApplications from "./components/WeeklyApplications";
import KanbanBoard from "./components/KanbanBoard";
import Footer from "./components/Footer";

export default function App() {

  // ✅ Load data from localStorage
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem("applications");
    return saved
      ? JSON.parse(saved)
      : [
          { company: "Google", position: "Frontend Developer", status: "Pending", date: "2025-03-12" },
          { company: "Amazon", position: "Backend Developer", status: "Interview", date: "2025-03-06" },
          { company: "Microsoft", position: "Backend Developer", status: "Pending", date: "2025-03-02" },
          { company: "Meta", position: "UI Designer", status: "Rejected", date: "2025-03-04" },
        ];
  });

  // ✅ Sidebar state
  const [openSidebar, setOpenSidebar] = useState(false);

  // ✅ Add / Delete
  const addApplication = (app) =>
    setApplications(prev => [...prev, app]);

  const deleteApplication = (index) =>
    setApplications(prev => prev.filter((_, i) => i !== index));

  // ✅ Save to localStorage
  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* 🔥 Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-lg
          transform transition-transform duration-300
          ${openSidebar ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:h-auto md:shadow-none
        `}
      >
        <Sidebar />
      </div>

      {/* 🔥 Overlay (mobile) */}
      {openSidebar && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setOpenSidebar(false)}
        />
      )}

      {/* 🔥 Main Layout */}
      <div className="flex-1 flex flex-col w-full">

        {/* Topbar */}
        <Topbar toggleSidebar={() => setOpenSidebar(!openSidebar)} />

        {/* Pages */}
        <div className="p-4 sm:p-6 max-w-7xl mx-auto w-full flex-1">
          <Routes>

            <Route
              path="/"
              element={<Dashboard applications={applications} />}
            />

            <Route
              path="/applications"
              element={
                <ApplicationsTable
                  applications={applications}
                  onDelete={deleteApplication}
                  onAdd={addApplication}
                />
              }
            />

            <Route
              path="/weekly"
              element={<WeeklyApplications applications={applications} />}
            />

            <Route
              path="/kanban"
              element={<KanbanBoard applications={applications} />}
            />

          </Routes>
        </div>

        
        <Footer />

      </div>
    </div>
  );
}