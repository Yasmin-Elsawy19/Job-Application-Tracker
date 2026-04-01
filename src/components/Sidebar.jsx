import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="h-full w-64 bg-blue-600 text-white p-6">
      
      <h1 className="text-xl sm:text-2xl font-bold mb-6">
        Job Tracker
      </h1>

      <ul className="space-y-4 text-sm sm:text-base">
        <li>
          <Link to="/" className="block hover:text-gray-200 transition">
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/applications" className="block hover:text-gray-200 transition">
            Applications
          </Link>
        </li>

        <li>
          <Link to="/weekly" className="block hover:text-gray-200 transition">
            Weekly
          </Link>
        </li>

        <li>
          <Link to="/kanban" className="block hover:text-gray-200 transition">
            Kanban Board
          </Link>
        </li>
      </ul>
    </div>
  );
}